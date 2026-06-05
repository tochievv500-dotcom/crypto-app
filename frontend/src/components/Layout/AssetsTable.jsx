import React from 'react';
import { Table } from 'antd';
import { useCrypto } from '../../context/crypto-context';


const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Price, $',
    dataIndex: 'price',
    sorter: (a, b) => a.price - b.price,
    defaultSortOrder: 'descend',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    sorter: (a, b) => a.amount - b.amount,
    defaultSortOrder: 'descend',
    filterSearch: true,
    width: '40%',
  },
];






export default function AssetsTable() {
    const {assets , crypto} = useCrypto();
    
    const data = assets.map((a)=>({
        key: a.id,
        name: a.name,
        price: (a.price).toFixed(2),
        amount: (a.amount).toFixed(2)}));

    return (
        <div>
             <Table pagination={false} columns={columns} dataSource={data}  />
        </div>
    )
};