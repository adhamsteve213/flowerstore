import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineClipboardList, HiOutlineUsers, HiArrowRight } from 'react-icons/hi';
import { adminAPI } from '../../api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          adminAPI.getProducts(0, 1),
          adminAPI.getOrders(0, 5),
          adminAPI.getUsers(0, 1),
        ]);
        setStats({
          products: productsRes.data.totalElements || 0,
          orders: ordersRes.data.totalElements || 0,
          users: usersRes.data.totalElements || 0,
        });
        setRecentOrders(ordersRes.data.content || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const cards = [
    {
      title: 'Total Products',
      value: stats.products,
      icon: HiOutlineShoppingBag,
      color: 'from-rose-500 to-pink-500',
      bg: 'bg-rose-50',
      link: '/admin/products',
    },
    {
      title: 'Total Orders',
      value: stats.orders,
      icon: HiOutlineClipboardList,
      color: 'from-indigo-500 to-purple-500',
      bg: 'bg-indigo-50',
      link: '/admin/orders',
    },
    {
      title: 'Total Users',
      value: stats.users,
      icon: HiOutlineUsers,
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
      link: '/admin/users',
    },
  ];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="text-gray-500 mt-1">Manage your flower store from here</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={card.link} className="block">
                <div className="card-3d p-6 hover:scale-[1.02] transition-transform">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${card.bg} rounded-2xl flex items-center justify-center`}>
                      <card.icon className={`w-6 h-6 text-${card.color.includes('rose') ? 'rose' : card.color.includes('indigo') ? 'indigo' : 'emerald'}-500`} />
                    </div>
                    <HiArrowRight className="w-5 h-5 text-gray-300" />
                  </div>
                  <p className="text-3xl font-bold text-gray-800">{loading ? '—' : card.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{card.title}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link
              to="/admin/products"
              className="card-3d p-6 flex items-center gap-4 hover:scale-[1.02] transition-transform group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌸</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 group-hover:text-rose-500 transition-colors">Manage Products</h3>
                <p className="text-sm text-gray-500">Add, edit, or remove flowers</p>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/admin/orders"
              className="card-3d p-6 flex items-center gap-4 hover:scale-[1.02] transition-transform group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 group-hover:text-indigo-500 transition-colors">Manage Orders</h3>
                <p className="text-sm text-gray-500">View and update order statuses</p>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="card-3d p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
              <Link to="/admin/orders" className="text-sm text-indigo-500 hover:text-indigo-600 font-medium">
                View All →
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No orders yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b border-gray-100">
                      <th className="pb-3 font-medium">Order</th>
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Total</th>
                      <th className="pb-3 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="py-3 font-semibold text-gray-800">#{order.id}</td>
                        <td className="py-3 text-gray-600">{order.customerUsername || order.shippingName}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-700' :
                            order.status === 'PAID' ? 'bg-blue-100 text-blue-700' :
                            order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 font-semibold text-gray-800">${Number(order.totalAmount).toFixed(2)}</td>
                        <td className="py-3 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
