import React from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
}

const Dashboard: React.FC<Props> = ({ products }) => {
  const totalItems = products.length;
  // คำนวณมูลค่ารวม
  const totalValue = products.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  // นับสินค้าที่หมดสต๊อก
  const outOfStockCount = products.filter(item => item.quantity === 0).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard สรุปภาพรวมสต๊อก</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-gray-500">รายการสินค้าทั้งหมด</p>
          <p className="text-2xl font-bold">{totalItems} รายการ</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
          <p className="text-gray-500">มูลค่ารวมของสต๊อก</p>
          <p className="text-2xl font-bold">{totalValue.toLocaleString()} บาท</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
          <p className="text-gray-500">สินค้าที่ของหมด</p>
          <p className="text-2xl font-bold text-red-500">{outOfStockCount} รายการ</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;