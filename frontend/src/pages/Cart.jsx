import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cartItems, removeFromCart, addToCart, getCartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Your Cart is Empty</h2>
        <p className="text-slate-500 mb-10 max-w-md mx-auto text-lg leading-relaxed">Looks like you haven't added anything to your cart yet. Discover your next favorite item.</p>
        <Link to="/shop" className="inline-flex items-center px-10 py-4 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-slate-900 hover:bg-primary transition-all duration-300 hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-10">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <motion.div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
            {cartItems.map((item) => (
              <div key={item._id} className="p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 group hover:bg-slate-50 transition-colors">
                <Link to={`/product/${item._id}`} className="shrink-0 w-28 h-28 bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center p-3 relative shadow-inner">
                  <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                </Link>
                
                <div className="flex-1 text-center sm:text-left">
                  <Link to={`/product/${item._id}`} className="text-xl font-bold text-slate-900 hover:text-primary transition-colors block mb-1">
                    {item.name}
                  </Link>
                  <div className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">{item.category}</div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 sm:mt-0">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm h-12">
                    <button 
                      onClick={() => addToCart(item, -1)}
                      className="px-4 h-full text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors text-lg"
                      disabled={item.qty <= 1}
                    >
                      -
                    </button>
                    <span className="px-4 h-full flex items-center border-x border-slate-200 font-bold text-slate-900 min-w-[3rem] justify-center">
                      {item.qty}
                    </span>
                    <button 
                      onClick={() => addToCart(item, 1)}
                      className="px-4 h-full text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors text-lg"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="w-28 text-center sm:text-right">
                    <span className="font-extrabold text-slate-900 text-lg">₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                    title="Remove item"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 sticky top-24 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-600 text-lg">
                <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                <span className="font-medium text-slate-900">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600 text-lg">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-10 pt-6 border-t border-slate-200">
              <span className="text-xl font-bold text-slate-900">Total</span>
              <span className="text-3xl font-black text-slate-900">₹{getCartTotal().toLocaleString('en-IN')}</span>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-slate-900 hover:bg-primary text-white font-medium px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 flex items-center justify-center group transform hover:-translate-y-1 text-lg"
            >
              Proceed to Checkout <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
