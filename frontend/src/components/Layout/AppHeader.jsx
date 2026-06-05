import { Layout ,  Select, Space, Button , Modal, Drawer} from 'antd';
import { useCrypto } from '../../context/crypto-context';
import { useState , useEffect } from 'react';
import CoinModal from './CoinInfoModal';
import AddAssetsForm from './AddAssetsForm';

const headerStyle = {
    width: '100%',
    textAlign: 'center',
    height: 60,
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#001529',
  };


 



export default function AppHeader (){
  const [select , setSelect] = useState(false)
  const [modal , setModal] = useState(false)
  const [coin , setCoin] = useState(null)
  const [drawer , setDrawer] = useState(false)
  const {crypto} = useCrypto()
  
  useEffect(() => {
    const keydown = event => {
      if (event.key === '/') {
        setSelect((prev) => !prev)
      }
    }
    document.addEventListener('keydown', keydown)
    return()=> document.removeEventListener('keydown', keydown)} , [])

function handleSelect(value){
  console.log(`selectedValue ${value}`)
  setModal(true)
  
  setCoin(crypto.find(coin => coin.id === value))
}
    return (<Layout.Header style={headerStyle}>
      <Select style={{width: 250}} 
      open={select}
      onSelect={handleSelect}
      onClick= {()=>setSelect((prev) => !prev)}
      value='press / to open ' 
      options={crypto.map(coin => ({
        label: coin.name,
        value: coin.id,
        icon: coin.icon,
      }))}
      optionRender={(option) => (
        <Space>
        <img  style={{width: 20, height: 20}} src={option.data.icon} alt={option.data.label} /> {' '}
        {option.data.label}
        </Space>
      )}></Select>
      <Button type='primary' onClick={()=>setDrawer(true)}>Add Asset</Button>
      <Modal open={modal} 
       onCancel={()=>setModal(false)}
       footer={null}>
      <CoinModal coin={coin} />
      </Modal>
      <Drawer  size={600}
       title='Add Asset' 
       open={drawer} 
       onClose={()=>setDrawer(false)}
       destroyOnClose={true}>
      <AddAssetsForm onClose={()=>setDrawer(false)} />
      </Drawer>
      
    </Layout.Header>)
}