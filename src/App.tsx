import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import { useInventory } from './hooks/useInventory';

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center">
        
        {/* Navigation เมนู */}
        <nav className="w-full bg-blue-600 p-4 text-white shadow-md flex justify-center space-x-6">
          <Link to="/" className="font-semibold hover:text-blue-200">Dashboard</Link>
          <Link to="/products" className="font-semibold hover:text-blue-200">จัดการสินค้า</Link>
        </nav>

        {/* พื้นที่แสดงเนื้อหา */}
        <div className="w-full max-w-4xl mt-8">
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={
              <Products 
                products={products} 
                onAdd={addProduct} 
                onUpdateQuantity={updateQuantity} 
                onDelete={deleteProduct} 
              />
            } />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;