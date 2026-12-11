import { Layout, Select, Space, Button, Modal, Drawer  } from 'antd';
import { useCrypto } from '../../context/crypto-context';
import { useState, useEffect } from 'react';
import CoinInfoModal from '../CoinInfoModal';
import AddAssetForm from '../AddAssetForm';

const headerStyle = {
    width: '100%',
  textAlign: 'center',
  height: 60,
  padding: '1rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};


export default function AppHeader() {
    const [select, setSelect] = useState(false)
    const [drawer, setDrawer] = useState(false)

    const [coin, setCoin] = useState(null)

    const [modal, setModal] = useState(false)
     const { crypto } = useCrypto();

     useEffect(() => {
        const keypress = (event) => {
            if (event.key === '/') {
                setSelect((prev) => !prev) 
            }           
        }

        document.addEventListener('keypress', keypress)
        return () => document.removeEventListener('keypress', keypress)
     }, []) ;

     function handleSelect(value) {
      setCoin(crypto.find((c) => c.id === value))
        setModal(true)
        setSelect((prev) => !prev)
     }



    return (
        <Layout.Header style={headerStyle}>
           <Select
    
    style={{ width: 250 }}
    open={select} 
    onSelect={handleSelect}
    onClick={() => setSelect((prev) => !prev)}
    value="press / to open"
    options={crypto.map((coin) => ({
      label: coin.name,
        value: coin.id,
        icon: coin.icon, 
    }))}
    optionRender={option => (
      <Space>
        <img style={{ width: 20}} src={option.data.icon} alt={option.data.label} /> {option.data.label}
      </Space>
    )}
  />
    <Modal
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={modal}
        footer={null}
        onOk={() => setModal(false)}
        onCancel={() => setModal(false)}
      >
       <CoinInfoModal coin={coin} />
      </Modal>

      <Drawer
        size={600}
        title="Add Asset"
        onClose={() => setDrawer(false)}
        open={drawer}
        destroyOnClose
      >
        <AddAssetForm onClose={() => setDrawer(false)} />
      </Drawer>

   <Button onClick={() => setDrawer(true)} type="primary">Add Asset</Button>
        </Layout.Header>
    )
}