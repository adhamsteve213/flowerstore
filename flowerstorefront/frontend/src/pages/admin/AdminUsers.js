import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUsers, HiShieldCheck } from 'react-icons/hi';
import { adminAPI } from '../../api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await adminAPI.getUsers(page, 20);
      setUsers(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    setUpdatingId(userId);
    try {
      await adminAPI.updateRole(userId, newRole);
      toast.success(`User role updated to ${newRole}`);
      fetchUsers();
    } catch (err) {
      toast.error('Failed to update role');
    }
    setUpdatingId(null);
  };

  if (loading) return <LoadingSpinner text="Loading users..." />;

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          Manage <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Users</span>
        </h1>

        {users.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineUsers className="w-20 h-20 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">No users found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {users.map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="card-3d p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg ${
                    user.role === 'ADMIN'
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500'
                      : 'bg-gradient-to-br from-gray-400 to-gray-500'
                  }`}>
                    {(user.fullName || user.username || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{user.fullName || user.username}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Joined {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.role === 'ADMIN' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {user.role}
                  </span>
                  <button
                    onClick={() => toggleRole(user.id, user.role)}
                    disabled={updatingId === user.id}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-gray-200
                      hover:border-indigo-300 hover:bg-indigo-50 transition-all disabled:opacity-50"
                  >
                    <HiShieldCheck className="w-3.5 h-3.5" />
                    {user.role === 'ADMIN' ? 'Revoke Admin' : 'Make Admin'}
                  </button>
                </div>
              </motion.div>
            ))}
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

export default AdminUsers;
