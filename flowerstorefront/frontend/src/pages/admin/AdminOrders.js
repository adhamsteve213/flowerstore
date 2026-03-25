import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineClipboardList } from 'react-icons/hi';
import { adminAPI } from '../../api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const statusOptions = ['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const statusColors = {
  PENDING: 'bg-amber-100 text-amber-700',
  PAID: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-indigo-100 text-indigo-700',
  SHIPPED: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-emerald-100 text-emerald-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filterStatus, setFilterStatus] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await adminAPI.getOrders(page, 15, filterStatus || undefined);
      setOrders(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, [page, filterStatus]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateStatus = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await adminAPI.updateOrderStatus(orderId, newStatus);
      toast.success(`Order #${orderId} updated to ${newStatus}`);
      fetchOrders();
    } catch (err) {
      toast.error('Failed to update status');
    }
    setUpdatingId(null);
  };

  if (loading) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          Manage <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Orders</span>
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => { setFilterStatus(''); setPage(0); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              !filterStatus ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg' : 'bg-white text-gray-600 shadow-md hover:bg-gray-50'
            }`}
          >
            All
          </button>
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => { setFilterStatus(s); setPage(0); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filterStatus === s ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg' : 'bg-white text-gray-600 shadow-md hover:bg-gray-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineClipboardList className="w-20 h-20 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">No orders found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="pb-3 font-semibold text-gray-600">Order</th>
                  <th className="pb-3 font-semibold text-gray-600">Customer</th>
                  <th className="pb-3 font-semibold text-gray-600">Items</th>
                  <th className="pb-3 font-semibold text-gray-600">Total</th>
                  <th className="pb-3 font-semibold text-gray-600">Date</th>
                  <th className="pb-3 font-semibold text-gray-600">Status</th>
                  <th className="pb-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-gray-800">#{order.id}</td>
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-800">{order.shippingName || order.customerUsername}</p>
                        <p className="text-xs text-gray-400">{order.customerEmail}</p>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600">{order.items?.length || 0} items</td>
                    <td className="py-4 font-bold text-gray-800">${Number(order.totalAmount).toFixed(2)}</td>
                    <td className="py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || statusColors.PENDING}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:border-indigo-500 outline-none disabled:opacity-50"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}
              className="px-4 py-2 rounded-xl bg-white shadow-md disabled:opacity-40 text-sm font-medium">Previous</button>
            <span className="px-4 py-2 text-sm text-gray-500">Page {page + 1} of {totalPages}</span>
            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1}
              className="px-4 py-2 rounded-xl bg-white shadow-md disabled:opacity-40 text-sm font-medium">Next</button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminOrders;
