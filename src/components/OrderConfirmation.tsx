import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Clock, MapPin, Phone, Mail, Download, Share2, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
}

interface Order {
  id: string;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  total: number;
  status: string;
  orderDate: string;
  deliveryAddress: string;
  paymentMethod: string;
  estimatedTime: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ isOpen, onClose, orderId }) => {
  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (orderId) {
      // Get order from localStorage (in real app, this would be from API)
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const foundOrder = orders.find((o: Order) => o.id === orderId);
      setOrder(foundOrder);
    }
  }, [orderId]);

  const handleDownloadReceipt = () => {
    if (!order) return;
    
    // Create receipt content
    const receiptContent = `
BELLA VISTA RESTAURANT
Receipt

Order ID: ${order.id}
Date: ${new Date(order.orderDate).toLocaleDateString()}
Time: ${new Date(order.orderDate).toLocaleTimeString()}

Customer: ${order.customerInfo.name}
Email: ${order.customerInfo.email}
Phone: ${order.customerInfo.phone}

Delivery Address: ${order.deliveryAddress}

Items:
${order.items.map(item => `${item.name} x${item.quantity} - Rs. ${(item.price * item.quantity).toLocaleString()}`).join('\n')}

Total: Rs. ${order.total.toLocaleString()}
Payment Method: ${order.paymentMethod}
Estimated Delivery: ${order.estimatedTime}

Thank you for choosing Bella Vista!
    `;

    // Create and download file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${order.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleShareOrder = () => {
    if (!order) return;
    
    const shareText = `I just ordered from Bella Vista! Order #${order.id} - ${order.items.length} items for Rs. ${order.total.toLocaleString()}. Can't wait to try it!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Bella Vista Order',
        text: shareText,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Order details copied to clipboard!');
    }
  };

  const handleSubmitRating = () => {
    // Save rating to localStorage (in real app, this would be sent to server)
    const ratings = JSON.parse(localStorage.getItem('ratings') || '[]');
    ratings.push({
      orderId: order?.id,
      rating: rating,
      feedback: feedback,
      date: new Date().toISOString()
    });
    localStorage.setItem('ratings', JSON.stringify(ratings));
    
    setShowRating(false);
    alert('Thank you for your feedback!');
  };

  if (!order) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Confirmed!</h2>
                  <p className="text-sm text-gray-500">Order #{order.id}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-300"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Success Message */}
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6 text-center">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">
                  Thank you for your order!
                </h3>
                <p className="text-green-700 dark:text-green-300">
                  We've received your order and will start preparing it right away.
                </p>
              </div>

              {/* Order Details */}
              <div className="space-y-6">
                {/* Delivery Info */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Delivery Information
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="font-semibold text-gray-700 dark:text-gray-300">{order.deliveryAddress}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="font-semibold text-gray-700 dark:text-gray-300">Estimated delivery: {order.estimatedTime}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="font-semibold text-gray-700 dark:text-gray-300">{order.customerInfo.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-bold text-gray-900 dark:text-white">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-gray-900 dark:text-white">Total:</span>
                      <span className="text-xl font-bold text-primary-600">Rs. {order.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Payment Method</h3>
                  <p className="font-semibold text-gray-700 dark:text-gray-300 capitalize">
                    {order.paymentMethod.replace('-', ' ')}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    onClick={handleDownloadReceipt}
                    className="flex items-center justify-center space-x-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Receipt</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={handleShareOrder}
                    className="flex items-center justify-center space-x-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 py-3 rounded-xl font-semibold hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Order</span>
                  </motion.button>
                </div>

                {/* Rating Section */}
                <div className="text-center">
                  <motion.button
                    onClick={() => setShowRating(true)}
                    className="bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Rate Your Experience
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Rating Modal */}
      <AnimatePresence>
        {showRating && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                How was your experience?
              </h3>
              
              <div className="flex justify-center space-x-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`w-8 h-8 ${
                      star <= rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                  >
                    <Star className="w-full h-full fill-current" />
                  </button>
                ))}
              </div>

              <textarea
                placeholder="Tell us about your experience (optional)"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-gray-800 dark:text-white placeholder:font-semibold placeholder:text-gray-500 mb-4"
                rows={3}
              />

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowRating(false)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitRating}
                  disabled={rating === 0}
                  className="flex-1 bg-primary-600 text-white py-2 rounded-xl font-semibold hover:bg-primary-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default OrderConfirmation;
