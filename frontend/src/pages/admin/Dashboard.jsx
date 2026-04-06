import { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, ShoppingCart, IndianRupee, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          axios.get('http://localhost:5000/api/products'),
          axios.get('http://localhost:5000/api/orders')
        ]);
        
        const productsCount = productsRes.data.length;
        const ordersCount = ordersRes.data.length;
        
        const revenue = ordersRes.data
          .filter(order => order.paymentStatus === 'Completed')
          .reduce((acc, order) => acc + order.totalPrice, 0);
          
        setStats({ products: productsCount, orders: ordersCount, revenue });
      } catch (error) {
        console.error('Error fetching dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="p-4 rounded-2xl bg-blue-50 text-blue-600 mr-5 shadow-sm">
            <IndianRupee className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Total Revenue</p>
            <p className="text-3xl font-black text-slate-900">₹{stats.revenue.toLocaleString('en-IN')}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-600 mr-5 shadow-sm">
            <ShoppingCart className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Total Orders</p>
            <p className="text-3xl font-black text-slate-900">{stats.orders}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="p-4 rounded-2xl bg-purple-50 text-purple-600 mr-5 shadow-sm">
            <Package className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Total Products</p>
            <p className="text-3xl font-black text-slate-900">{stats.products}</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8"
      >
        <div className="flex items-center mb-6">
          <TrendingUp className="h-6 w-6 text-primary mr-3" />
          <h3 className="text-xl font-bold text-slate-900">System Status</h3>
        </div>
        <div className="text-slate-600 leading-relaxed">
          The Zaiden Drop eCommerce platform is running smoothly. Orders are processing normally and Razorpay payment gateway is connected securely.
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
