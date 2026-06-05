import { useState } from 'react';
import CoinInfo from './CoinInfo';
import {
  Select,
  Space,
  Divider,
  Form,
  InputNumber,
  Button,
  DatePicker,
  Result
} from 'antd';
import { useCrypto } from '../../context/crypto-context';

const validateMessage = {
  required: '${label} is required',
  types: {
    number: '${label} must be a number',
    min: '${label} must be greater than 0',
  },
  number: {
    min: '${label} must be greater than 0',
  },
  
  
}

export default function AddAssetsForm({onClose}) {
  const [form] = Form.useForm();
  const { crypto, addAsset } = useCrypto();
  const [coin, setCoin] = useState(null);
  const [submit, setSubmit] = useState(false);
  const [addedAsset, setAddedAsset] = useState(null);

if(submit && addedAsset) {
  return (
    <Result
    status="success"
    title="Asset added successfully"
    subTitle={`added ${addedAsset.amount} ${coin.name} at ${addedAsset.price.toFixed(2)} per unit`}
    extra={
    <Button type="primary"  key='close' onClick={onClose}>Add another asset</Button>}
    />
  );
}


  function onFinish(values) {
    const newAsset = {
        id: coin.id,
        amount: values.amount,
        price: values.price,
        date: values.date ?. $d ?? new Date() };
    
     setAddedAsset(newAsset);
     setSubmit(true);
     addAsset(newAsset);
  }
  

  function handleAmountChange(value) {
    const price = form.getFieldValue('price');
    form.setFieldsValue({
      
      total:  +(value*price).toFixed(2),
    });
  }

  function handlePriceChange(value) {
   const amount = form.getFieldValue('amount');
    form.setFieldsValue({
      total: +(value * amount).toFixed(2),
    });
  }

  if (!coin) {
    return (
      <Select
        style={{ width: '100%' }}
        onSelect={(v) => setCoin(crypto.find((c) => c.id === v))}
        placeholder="Select a coin"
        options={crypto.map((c) => ({
          label: c.name,
          value: c.id,
          icon: c.icon,
        }))}
        optionRender={(option) => (
          <Space>
            <img
              style={{ width: 20, height: 20 }}
              src={option.data.icon}
              alt={option.data.label}
            />{' '}
            {option.data.label}
          </Space>
        )}
      />
    );
  }

  return (
    <Form
    form={form}
      name="add-asset-form"
      labelCol={{ span: 4 }}
      wrapperCol={{ span: 10 }}
      style={{ maxWidth: 600 }}
      initialValues={{
        price: +coin.price.toFixed(2),
        total: coin.price * coin.amount,
      }}
      onFinish={onFinish}
      validateMessages={validateMessage}
    >
      <CoinInfo coin={coin} />
      <Divider />

      <Form.Item
      style={{width: '100%'}}
        label="Amount"
        name="amount"
        rules={[
          {
            required: true,
            type: 'number',
            min: 0,
          },
        ]}
      >
        <InputNumber style={{width: '100%'}} placeholder='Enter amount' onChange={handleAmountChange}/>
      </Form.Item>

      <Form.Item
      style={{width: '100%'}}
        label="Price"
        name="price">
        <InputNumber  onChange={handlePriceChange} />  
      </Form.Item>

      <Form.Item
       label="Total" 
       name="total">
       <InputNumber disabled />
      </Form.Item>

      <Form.Item label="Date" 
      name="date">
       <DatePicker showTime />
      </Form.Item>






      <Form.Item>
        <Button type="primary" htmlType="submit">
          Add Asset
        </Button>
      </Form.Item>
    </Form>
  );
}
