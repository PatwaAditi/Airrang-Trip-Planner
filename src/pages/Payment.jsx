import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, ShieldCheck, Lock, ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
import { processPayment } from '../services/paymentService';
import { useCurrency } from '../context/CurrencyContext';
import { formatPrice, convertPrice } from '../utils/currency';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currency, rates } = useCurrency();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [paymentId, setPaymentId] = useState('');

  const item = location.state?.item;

  useEffect(() => {
    if (!item) {
      navigate(-1);
    }
  }, [item, navigate]);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Convert USD price to INR for Razorpay
      const amountInINR = convertPrice(item?.price || 500, 'INR', rates);
      
      const result = await processPayment(amountInINR, 'INR', {
        name: item?.name,
        description: `Booking for ${item?.name}`,
        prefill: {
          name: 'Guest User',
          email: 'guest@example.com'
        }
      });
      
      if (result.success) {
        setSuccess(true);
        setPaymentId(result.paymentId);
      }
    } catch (error) {
      console.error("Payment failed:", error);
      alert("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
          <p className="text-gray-600 mb-4">Your booking for <span className="font-bold text-gray-900">{item?.name}</span> has been confirmed.</p>
          
          <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 mb-8 flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <MessageSquare className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="font-bold text-orange-900">SMS Sent!</p>
              <p className="text-sm text-orange-700">
                We've sent your {item?.type === 'flight' ? 'tickets' : 'room numbers'} to your registered phone number.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl mb-8 inline-block">
            <span className="text-xs text-gray-400 uppercase font-bold block mb-1">Payment ID</span>
            <span className="font-mono text-sm text-gray-900">{paymentId}</span>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="block w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all"
          >
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-orange-600" />
              Payment Details
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Card Number</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input
                      type="text"
                      placeholder="**** **** **** ****"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                      disabled
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">CVV</label>
                  <input
                    type="text"
                    placeholder="***"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                    disabled
                  />
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-sm text-orange-800">
                  Secure checkout powered by Razorpay. Your payment information is encrypted and never stored on our servers.
                </p>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 disabled:opacity-50"
              >
                {loading ? 'Processing...' : `Pay ${formatPrice(item?.price || 0, currency, rates)}`}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-8">
            <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
            {item && (
              <div className="space-y-4">
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">
                    {item.type === 'flight' ? `${item.from} → ${item.to}` : (item.address || 'Standard Room')}
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-50 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Base Price</span>
                    <span className="font-bold">{formatPrice(item.price, currency, rates)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Taxes & Fees</span>
                    <span className="font-bold">{formatPrice(item.price * 0.1, currency, rates)}</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-gray-100">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-xl font-black text-orange-600">
                      {formatPrice(item.price * 1.1, currency, rates)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
