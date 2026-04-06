import { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock, ExternalLink } from 'lucide-react';

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/orders');
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateDeliveryStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}/deliver`, { status });
      fetchOrders();
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Failed to update delivery status');
    }
  };

  if (loading) return <div>Loading orders...</div>;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Orders Management</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-y border-slate-200">
              <th className="p-4 font-bold rounded-tl-xl w-32">Order ID</th>
              <th className="p-4 font-bold">Customer Info</th>
              <th className="p-4 font-bold">Items</th>
              <th className="p-4 font-bold">Total Amount</th>
              <th className="p-4 font-bold">Payment</th>
              <th className="p-4 font-bold">Delivery Status</th>
              <th className="p-4 font-bold text-right rounded-tr-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map(order => (
              <tr key={order._id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-4 text-xs text-slate-500 font-mono tracking-tighter align-top pt-5">{order._id.substring(0, 10)}...</td>
                <td className="p-4 align-top pt-5">
                  <p className="font-bold text-slate-900 mb-1">{order.guestDetails.name}</p>
                  <p className="text-sm text-slate-600 font-medium mb-1">{order.guestDetails.phone}</p>
                  <p className="text-xs text-slate-500 truncate max-w-[200px]" title={order.guestDetails.address}>{order.guestDetails.address}</p>
                </td>
                <td className="p-4 align-top pt-5">
                  <div className="flex flex-col gap-2">
                    {order.orderItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-8 h-8 rounded-md bg-white border border-slate-100 p-1 flex-shrink-0">
                          <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} className="w-full h-full object-contain" alt="item" />
                        </div>
                        <span className="font-medium text-slate-700 truncate max-w-[120px]">{item.name}</span>
                        <span className="text-slate-400 font-bold mx-1">x</span>
                        <span className="font-bold text-slate-900">{item.qty}</span>
                      </div>
                    ))}
                  </div>
                </td>
                <td className="p-4 font-black text-slate-900 align-top pt-5">₹{order.totalPrice.toLocaleString('en-IN')}</td>
                <td className="p-4 align-top pt-5">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center shadow-sm ${
                    order.paymentStatus === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                    order.paymentStatus === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-red-50 text-red-700 border border-red-100'
                  }`}>
                    {order.paymentStatus}
                  </span>
                  {order.razorpayPaymentId && (
                    <div className="text-[10px] text-slate-400 font-mono mt-2 truncate max-w-[100px]" title={order.razorpayPaymentId}>
                      {order.razorpayPaymentId}
                    </div>
                  )}
                </td>
                <td className="p-4 align-top pt-5">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center shadow-sm ${
                    order.deliveryStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                    order.deliveryStatus === 'Shipped' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}>
                    {order.deliveryStatus === 'Pending' && <Clock className="w-3.5 h-3.5 mr-1.5" />}
                    {order.deliveryStatus === 'Shipped' && <Truck className="w-3.5 h-3.5 mr-1.5" />}
                    {order.deliveryStatus === 'Delivered' && <CheckCircle className="w-3.5 h-3.5 mr-1.5" />}
                    {order.deliveryStatus}
                  </span>
                </td>
                <td className="p-4 text-right align-top pt-5">
                  <select 
                    value={order.deliveryStatus} 
                    onChange={(e) => updateDeliveryStatus(order._id, e.target.value)}
                    className="text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary font-bold text-slate-700 shadow-sm cursor-pointer outline-none hover:bg-slate-50 transition-colors"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-2xl mt-4 border border-dashed border-slate-200">
            <Package className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <p className="text-lg text-slate-600 font-bold mb-1">No orders yet</p>
            <p className="text-slate-400">When customers place orders, they will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersList;
