import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <CheckCircle className="h-28 w-28 text-primary mb-8" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6"
      >
        Order Confirmed!
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-slate-500 mb-12 max-w-2xl leading-relaxed"
      >
        Thank you for your purchase. We've received your order and are packing it up carefully. Have a beautiful day ahead.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link to="/shop" className="inline-flex items-center px-10 py-5 border border-transparent text-xl font-bold rounded-2xl shadow-xl text-white bg-slate-900 hover:bg-primary transition-all duration-300">
          Continue Shopping <ArrowRight className="ml-3 h-6 w-6" />
        </Link>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
