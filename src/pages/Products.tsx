import React, { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  onAdd: (name: string, price: number, quantity: number) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onDelete: (id: number) => void;
}

const Products: React.FC<Props> = ({ products, onAdd, onUpdateQuantity, onDelete }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price === '' || quantity === '') return;
    onAdd(name, Number(price), Number(quantity));
    setName(''); setPrice(''); setQuantity('');
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">จัดการสินค้า</h1>

      {/* ฟอร์มเพิ่มสินค้า */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm mb-1">ชื่อสินค้า</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded w-full" required />
        </div>
        <div>
          <label className="block text-sm mb-1">ราคา</label>
          <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="border p-2 rounded w-full" min="0" required />
        </div>
        <div>
          <label className="block text-sm mb-1">จำนวนเริ่มต้น</label>
          <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="border p-2 rounded w-full" min="0" required />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">เพิ่มสินค้า</button>
      </form>

      {/* ช่องค้นหา */}
      <input 
        type="text" 
        placeholder="ค้นหาสินค้า..." 
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="border p-2 rounded w-full md:w-1/3 mb-4"
      />

      {/* รายการสินค้า */}
      <div className="space-y-4">
        {filteredProducts.map(product => (
          <div key={product.id} className={`p-4 rounded-lg shadow flex items-center justify-between border ${product.quantity === 0 ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'}`}>
            <div>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">ราคา: {product.price} บาท</p>
              {product.quantity === 0 ? (
                <span className="text-red-500 font-bold text-sm">สินค้าหมด</span>
              ) : (
                <p className="text-gray-600">คงเหลือ: {product.quantity} ชิ้น</p>
              )}
            </div>
            <div className="flex gap-2">
              <button onClick={() => onUpdateQuantity(product.id, -1)} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">-</button>
              <button onClick={() => onUpdateQuantity(product.id, 1)} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">+</button>
              <button onClick={() => onDelete(product.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">ลบ</button>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && <p className="text-gray-500 text-center py-4">ไม่พบรายการสินค้า</p>}
      </div>
    </div>
  );
};

export default Products;