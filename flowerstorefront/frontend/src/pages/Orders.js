import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineClipboardList, HiOutlineEye, HiOutlineClock, HiCheckCircle, HiXCircle } from 'react-icons/hi';
import { orderAPI } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';

const statusConfig = {
  PENDING: { color: 'bg-amber-100 text-amber-700', icon: HiOutlineClock, label: 'Pending' },
  PAID: { color: 'bg-blue-100 text-blue-700', icon: HiCheckCircle, label: 'Paid' },
  PROCESSING: { color: 'bg-indigo-100 text-indigo-700', icon: HiOutlineClock, label: 'Processing' },
  SHIPPED: { color: 'bg-purple-100 text-purple-700', icon: HiOutlineClock, label: 'Shipped' },
  DELIVERED: { color: 'bg-emerald-100 text-emerald-700', icon: HiCheckCircle, label: 'Delivered' },
  CANCELLED: { color: 'bg-red-100 text-red-700', icon: HiXCircle, label: 'Cancelled' },
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await orderAPI.getAll(page, 10);
        setOrders(data.content || []);
        setTotalPages(data.totalPages || 0);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [page]);

  if (loading) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">
          My <span className="gradient-text">Orders</span>
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <HiOutlineClipboardList className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            </motion.div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
            <Link to="/flowers" className="btn-primary">Browse Flowers</Link>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {orders.map((order, i) => {
                const config = statusConfig[order.status] || statusConfig.PENDING;
                const StatusIcon = config.icon;
                const isExpanded = expandedOrder === order.id;

                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="card-3d overflow-hidden"
                  >
                    {/* Order Header */}
                    <div
                      onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                      className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center">
                          <HiOutlineClipboardList className="w-6 h-6 text-rose-500" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">Order #{order.id}</h3>
                          <p className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric', month: 'long', day: 'numeric',
                              hour: '2-digit', minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${config.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {config.label}
                        </span>
                        <span className="text-lg font-bold gradient-text">${Number(order.totalAmount).toFixed(2)}</span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          className="text-gray-400"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </motion.div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-gray-100 overflow-hidden"
                        >
                          <div className="p-5 space-y-4">
                            {/* Shipping Info */}
                            <div className="bg-gray-50 rounded-2xl p-4">
                              <h4 className="font-semibold text-gray-700 text-sm mb-2">Shipping Details</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
                                <div><span className="text-gray-400">Name:</span> {order.shippingName}</div>
                                <div><span className="text-gray-400">Phone:</span> {order.shippingPhone}</div>
                                <div><span className="text-gray-400">Address:</span> {order.shippingAddress}</div>
                              </div>
                            </div>

                            {/* Items */}
                            <div>
                              <h4 className="font-semibold text-gray-700 text-sm mb-3">Items</h4>
                              <div className="space-y-2">
                                {order.items?.map((item) => (
                                  <div key={item.id} className="flex items-center justify-between bg-white rounded-xl p-3 border border-gray-100">
                                    <div className="flex items-center gap-3">
                                      <Link
                                        to={`/flowers/${item.productId}`}
                                        className="font-medium text-gray-800 hover:text-rose-500 text-sm transition-colors"
                                      >
                                        {item.productName}
                                      </Link>
                                      <span className="text-xs text-gray-400">× {item.quantity}</span>
                                    </div>
                                    <span className="font-semibold text-gray-700 text-sm">${Number(item.subtotal).toFixed(2)}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(Math.max(0, page - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 rounded-xl bg-white shadow-md disabled:opacity-40 text-sm font-medium"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm text-gray-500">
                  Page {page + 1} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                  disabled={page >= totalPages - 1}
                  className="px-4 py-2 rounded-xl bg-white shadow-md disabled:opacity-40 text-sm font-medium"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Orders;
