import { createContext } from "react";

import { useState, useEffect , useContext } from "react";

import { fakeFetch, fetchAssets } from "../components/Layout/Api";

import { persentDiifrence } from "../untils";



const CryptoContext = createContext({

    assets : [],

    crypto : [],

    loading : false,

    addAsset: () => {},

})



function mapAsset(asset, result){

  const coin = result.find((c)=>c.id===asset.id)

  return{

    grow: asset.price < coin.price, 

    growPercent: persentDiifrence(asset.price , coin.price),

    totalAmount: asset.amount * coin.price , 

    totalProfit: asset.amount * coin.price - asset.amount * asset.price,

    name: coin.name,

    ...asset,

  }

}



export function CryptoContextProvider({children}){

    

  const [loading , setLoading] = useState(false)

  const [crypto , setCrypto ] = useState([])

  const [assets , setAssets ] = useState([])



  useEffect(()=>{

    setLoading(true)

    async function preload (){

     const  {result} = await fakeFetch()

     const assets = await fetchAssets()



     setAssets(assets.map((asset)=> mapAsset(asset, result)))

     setCrypto(result)

     setLoading(false)

    }

    preload()

  },[])



function addAsset(newAsset){

  setAssets((prevAssets)=>[...prevAssets, mapAsset(newAsset, crypto)])

}



return (<CryptoContext.Provider value={{assets, crypto, loading , addAsset }}>{children}</CryptoContext.Provider>)

}



export default CryptoContext;



export function useCrypto(){

  return useContext(CryptoContext)  

}

