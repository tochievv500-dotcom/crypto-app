import { cryptoData, cryptoAssets } from '../../data';

export  function fakeFetch(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(cryptoData);
        }, 1);
    });
}

export  function fetchAssets(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(cryptoAssets);
        }, 5);
    });
}