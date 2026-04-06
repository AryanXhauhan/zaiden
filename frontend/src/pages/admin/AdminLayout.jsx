import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, LogOut } from 'lucide-react';

const AdminLayout = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="flex h-screen bg-slate-50 antialiased font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col transition-all duration-300 shadow-xl z-20">
        <div className="h-16 flex items-center px-6 bg-slate-950/50 border-b border-slate-800">
          <span className="text-xl font-extrabold tracking-tight text-emerald-400">Zaiden Admin</span>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          <Link 
            to="/admin" 
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-medium ${isActive('/admin') && location.pathname === '/admin' ? 'bg-primary text-white shadow-md shadow-primary/20 bg-opacity-90' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard className="h-5 w-5 mr-3" /> Dashboard
          </Link>
          <Link 
            to="/admin/products" 
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-medium ${isActive('/admin/products') ? 'bg-primary text-white shadow-md shadow-primary/20 bg-opacity-90' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Package className="h-5 w-5 mr-3" /> Products
          </Link>
          <Link 
            to="/admin/orders" 
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-medium ${isActive('/admin/orders') ? 'bg-primary text-white shadow-md shadow-primary/20 bg-opacity-90' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <ShoppingCart className="h-5 w-5 mr-3" /> Orders
          </Link>
        </div>

        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center justify-center px-4 py-3 text-slate-400 hover:text-white hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors font-medium">
            <LogOut className="h-5 w-5 mr-3" /> Exit Admin Space
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 shadow-sm justify-between z-10 box-border">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">
            {location.pathname === '/admin' ? 'Overview Dashboard' : 
             location.pathname.includes('products') ? 'Product Management' : 'Order Management'}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">A</div>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-8 custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
