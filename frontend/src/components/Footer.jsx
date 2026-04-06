import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Zaiden Drop</h3>
            <p className="text-sm leading-relaxed text-slate-400">Premium merchandise, perfumes, clothes, and jewellery. Your one-stop shop for modern lifestyle aesthetics.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link to="/cart" className="hover:text-primary transition-colors">Your Cart</Link></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <p className="text-sm mb-4 text-slate-400">Subscribe to our newsletter for early access to drops.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-slate-800 text-white px-4 py-2 w-full rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary border border-slate-700 border-r-0" />
              <button className="bg-primary text-white px-5 py-2 rounded-r-md hover:bg-emerald-600 transition-colors font-medium">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Zaiden Drop. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
