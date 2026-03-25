import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCreditCard, HiCash, HiLocationMarker, HiPhone, HiUser, HiArrowLeft, HiCheck } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cart, totalPrice, totalItems, clearCart, fetchCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shippingName: '',
    shippingPhone: '',
    shippingAddress: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cardInfo, setCardInfo] = useState({ number: '', expiry: '', cvv: '' });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const deliveryFee = 10.0;
  const serviceFee = 2.5;
  const total = totalPrice + deliveryFee + serviceFee;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const { data: order } = await orderAPI.checkout({
        shippingAddress: form.shippingAddress,
        shippingPhone: form.shippingPhone,
        shippingName: form.shippingName,
      });

      if (paymentMethod === 'card' && order.stripeClientSecret) {
        // For Stripe payment, attempt to confirm
        try {
          await orderAPI.confirm(order.stripeClientSecret.split('_secret_')[0]);
        } catch {
          // Payment will be processed via webhook
        }
      }

      await fetchCart();
      toast.success('Order placed successfully! 🌸');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page-container max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Back */}
        <button
          onClick={() => step === 1 ? navigate('/cart') : setStep(1)}
          className="flex items-center gap-2 text-gray-600 hover:text-rose-500 font-medium mb-6 transition-colors"
        >
          <HiArrowLeft className="w-5 h-5" />
          {step === 1 ? 'Back to Cart' : 'Back to Shipping'}
        </button>

        <h1 className="section-title">
          <span className="gradient-text">Checkout</span>
        </h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-10">
          {[
            { num: 1, label: 'Shipping' },
            { num: 2, label: 'Payment' },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-3 flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  step >= s.num
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > s.num ? <HiCheck className="w-5 h-5" /> : s.num}
              </div>
              <span className={`font-medium text-sm ${step >= s.num ? 'text-gray-800' : 'text-gray-400'}`}>
                {s.label}
              </span>
              {s.num < 2 && (
                <div className={`flex-1 h-0.5 rounded ${step > s.num ? 'bg-rose-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {step === 1 && (
              <motion.form
                key="shipping"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleShippingSubmit}
                className="card-3d p-6 md:p-8 space-y-5"
              >
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <HiLocationMarker className="w-5 h-5 text-rose-500" />
                  Shipping Information
                </h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={form.shippingName}
                      onChange={(e) => setForm({ ...form, shippingName: e.target.value })}
                      required
                      placeholder="Enter your full name"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={form.shippingPhone}
                      onChange={(e) => setForm({ ...form, shippingPhone: e.target.value })}
                      required
                      placeholder="Enter phone number"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery Address</label>
                  <div className="relative">
                    <HiLocationMarker className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <textarea
                      value={form.shippingAddress}
                      onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
                      required
                      placeholder="Enter your delivery address"
                      rows={3}
                      className="input-field pl-12 resize-none"
                    />
                  </div>
                </div>

                <button type="submit" className="w-full btn-primary text-lg">
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card-3d p-6 md:p-8 space-y-6"
              >
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <HiCreditCard className="w-5 h-5 text-rose-500" />
                  Payment Method
                </h2>

                {/* Payment Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 ${
                      paymentMethod === 'cash'
                        ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <HiCash className={`w-8 h-8 mb-2 ${paymentMethod === 'cash' ? 'text-emerald-500' : 'text-gray-400'}`} />
                    <p className="font-semibold text-gray-800">Cash on Delivery</p>
                    <p className="text-xs text-gray-500 mt-1">Pay when delivered</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 ${
                      paymentMethod === 'card'
                        ? 'border-rose-500 bg-rose-50 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <HiCreditCard className={`w-8 h-8 mb-2 ${paymentMethod === 'card' ? 'text-rose-500' : 'text-gray-400'}`} />
                    <p className="font-semibold text-gray-800">Credit Card</p>
                    <p className="text-xs text-gray-500 mt-1">Visa, Mastercard</p>
                  </button>
                </div>

                {/* Card Form */}
                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                      <input
                        type="text"
                        value={cardInfo.number}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                          setCardInfo({ ...cardInfo, number: v.replace(/(.{4})/g, '$1 ').trim() });
                        }}
                        placeholder="1234 5678 9012 3456"
                        className="input-field"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                        <input
                          type="text"
                          value={cardInfo.expiry}
                          onChange={(e) => {
                            let v = e.target.value.replace(/\D/g, '').slice(0, 4);
                            if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
                            setCardInfo({ ...cardInfo, expiry: v });
                          }}
                          placeholder="MM/YY"
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                        <input
                          type="text"
                          value={cardInfo.cvv}
                          onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                          placeholder="123"
                          className="input-field"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Place Order */}
                <motion.button
                  onClick={handleCheckout}
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary text-lg flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>Place Order — ${total.toFixed(2)}</>
                  )}
                </motion.button>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="card-3d p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h3>

              <div className="space-y-3 max-h-60 overflow-y-auto mb-4 pr-1">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                      <img src={getImageUrl(item.productId)} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{item.productName}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">${Number(item.subtotal).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <hr className="border-gray-200 mb-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span className="font-semibold">${serviceFee.toFixed(2)}</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-lg font-bold text-gray-800 pt-1">
                  <span>Total</span>
                  <span className="gradient-text">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Need image URL helper in this component
const getImageUrl = (productId) => {
  const base = process.env.REACT_APP_API_URL || 'http://localhost:8080';
  return `${base}/api/products/${productId}/image`;
};

export default Checkout;
