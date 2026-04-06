import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save, UploadCloud } from 'lucide-react';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isAddMode = id === 'new';

  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    image: '',
    category: '',
    stock: 0,
    description: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(!isAddMode);

  useEffect(() => {
    if (!isAddMode) {
      const fetchProduct = async () => {
        try {
          const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
          setFormData({
            name: data.name,
            price: data.price,
            image: data.image,
            category: data.category,
            stock: data.stock,
            description: data.description
          });
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isAddMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    data.append('description', formData.description);
    if (file) {
      data.append('image', file);
    }

    try {
      if (isAddMode) {
        await axios.post('http://localhost:5000/api/products', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.put(`http://localhost:5000/api/products/${id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      navigate('/admin/products');
    } catch (error) {
      console.error(error);
      alert('Failed to save product');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/admin/products" className="inline-flex items-center text-slate-500 hover:text-primary mb-6 transition-colors font-medium">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Products Catalog
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-10">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-8 border-b border-slate-100 pb-6 tracking-tight">
          {isAddMode ? 'Add New Drop' : 'Edit Product Details'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Product Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Price (₹)</label>
                  <input 
                    type="number" 
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Stock Count</label>
                  <input 
                    type="number" 
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Category</label>
                <input 
                  type="text" 
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium shadow-sm"
                  placeholder="e.g. Perfumes, Apparel, Merch"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Product Media</label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors relative min-h-[160px]">
                  {file ? (
                    <div className="text-sm font-bold text-emerald-700 bg-emerald-100 px-4 py-2 rounded-lg shadow-sm">{file.name} selected</div>
                  ) : formData.image && !isAddMode ? (
                    <img src={`http://localhost:5000${formData.image}`} alt="Current" className="h-28 object-contain drop-shadow-md mb-3" />
                  ) : (
                    <UploadCloud className="h-12 w-12 text-slate-400 mb-3" />
                  )}
                  <p className="text-sm text-slate-500 text-center mt-2 font-medium">
                    {isAddMode ? 'Drag and drop or click to upload Media' : 'Click to replace current Image'}
                  </p>
                  <input 
                    type="file" 
                    onChange={(e) => setFile(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept="image/*"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Full Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 resize-none font-medium text-sm leading-relaxed shadow-sm"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex justify-end">
            <button 
              type="submit"
              className="bg-slate-900 hover:bg-primary text-white px-10 py-4 rounded-xl font-bold flex items-center shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 text-lg"
            >
              <Save className="h-5 w-5 mr-3" />
              {isAddMode ? 'Launch Product' : 'Save Details'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEdit;
