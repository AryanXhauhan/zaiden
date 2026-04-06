import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products');
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        console.error(error);
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Products Catalog</h2>
        <Link to="/admin/products/new" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium flex items-center shadow-sm transition-colors">
          <Plus className="h-5 w-5 mr-2" /> Add Product
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-y border-slate-200">
              <th className="p-4 font-semibold rounded-tl-xl w-32">Image</th>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold">Stock</th>
              <th className="p-4 font-semibold text-right rounded-tr-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map(product => (
              <tr key={product._id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-4">
                  <div className="w-16 h-16 bg-white border border-slate-100 rounded-lg p-1 overflow-hidden flex items-center justify-center shadow-sm">
                    <img src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} alt="" className="max-w-full max-h-full object-contain" />
                  </div>
                </td>
                <td className="p-4 font-bold text-slate-900">{product.name}</td>
                <td className="p-4 text-slate-700 font-semibold">₹{product.price.toLocaleString('en-IN')}</td>
                <td className="p-4"><span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-xs font-semibold">{product.category}</span></td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-md text-xs font-bold ${product.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <Link to={`/admin/products/${product._id}/edit`} className="inline-flex items-center text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-2.5 rounded-lg transition-colors mr-2 border border-transparent hover:border-blue-100">
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button onClick={() => deleteHandler(product._id)} className="inline-flex items-center text-red-500 hover:text-red-700 hover:bg-red-50 p-2.5 rounded-lg transition-colors border border-transparent hover:border-red-100">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsList;
