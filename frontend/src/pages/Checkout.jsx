import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { ShieldCheck, Truck, Lock } from 'lucide-react';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await loadRazorpayScript();
    
    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      setLoading(false);
      return;
    }

    try {
      const { data: orderResponse } = await axios.post('http://localhost:5000/api/orders', {
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id
        })),
        guestDetails: formData,
        totalPrice: getCartTotal()
      });

      const options = {
        key: orderResponse.keyId,
        amount: orderResponse.amount,
        currency: orderResponse.currency,
        name: 'Zaiden Drop',
        description: 'Premium Merch Purchase',
        order_id: orderResponse.razorpayOrderId,
        handler: async function (response) {
          try {
            await axios.post('http://localhost:5000/api/orders/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              order_id: orderResponse.orderId
            });

            clearCart();
            navigate('/success');
          } catch (error) {
            console.error('Payment verification failed', error);
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: formData.name,
          contact: formData.phone
        },
        theme: {
          color: '#10b981'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error('Checkout error', error);
      alert('Something went wrong during checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-8">Secure Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="w-full lg:w-3/5">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-8">
            <div className="flex items-center mb-8 pb-4 border-b border-slate-100">
              <Truck className="h-7 w-7 text-emerald-500 mr-4" />
              <h2 className="text-2xl font-bold text-slate-900">Shipping Details</h2>
            </div>
            
            <form onSubmit={handlePayment} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 font-medium"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Complete Delivery Address</label>
                <textarea 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 resize-none font-medium"
                  placeholder="Street details, Landmark, Floor, City, Pincode"
                ></textarea>
              </div>

              <div className="pt-8">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center py-5 px-6 border border-transparent text-xl font-bold rounded-2xl text-white bg-slate-900 hover:bg-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 shadow-xl"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Lock className="h-6 w-6 mr-3" />
                      Pay ₹{getCartTotal().toLocaleString('en-IN')} via Razorpay
                    </>
                  )}
                </button>
                <p className="mt-5 text-center text-sm font-medium text-slate-500 flex items-center justify-center bg-emerald-50 py-2 rounded-lg text-emerald-700">
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  Payments are 100% secure and encrypted
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="w-full lg:w-2/5">
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 sticky top-24 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">In Your Cart</h3>
            <div className="space-y-6 mb-6 overflow-y-auto max-h-[40vh] pr-2 custom-scrollbar">
              {cartItems.map(item => (
                <div key={item._id} className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-white rounded-xl p-2 border border-slate-100 flex-shrink-0 shadow-sm">
                    <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 md:line-clamp-1">{item.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">Qty: {item.qty}</p>
                  </div>
                  <div className="text-base font-extrabold text-slate-900">
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-4 mb-6 pt-8 border-t border-slate-200">
              <div className="flex justify-between text-slate-600 text-lg">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600 text-lg">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-6 border-t border-slate-200">
              <span className="text-lg font-bold text-slate-900 uppercase">Total to Pay</span>
              <span className="text-3xl font-black text-slate-900">₹{getCartTotal().toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
