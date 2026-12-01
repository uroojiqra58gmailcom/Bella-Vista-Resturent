import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Smartphone, Banknote, CheckCircle, Lock, Shield } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
  deliveryInfo: {
    address: string;
    phone: string;
    instructions: string;
  };
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  processingFee: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess, deliveryInfo }) => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  const [guestName, setGuestName] = useState('');

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'credit-card',
      name: 'Credit/Debit Card',
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Visa, Mastercard, American Express',
      processingFee: 0
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <Smartphone className="w-6 h-6" />,
      description: 'Pay with your PayPal account',
      processingFee: 0
    },
    {
      id: 'cash',
      name: 'Cash on Delivery',
      icon: <Banknote className="w-6 h-6" />,
      description: 'Pay when your order arrives',
      processingFee: 2.00
    }
  ];

  const handlePayment = async () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    // Check if guest user needs to provide name
    if (!user && !guestName.trim()) {
      alert('Please enter your name for the order');
      return;
    }

    if (selectedPayment === 'credit-card' && (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardName)) {
      alert('Please fill in all card details');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Generate order ID
      const orderId = `ORD-${Date.now()}`;

      // Create order object
      const order = {
        id: orderId,
        items: items,
        total: totalPrice + (paymentMethods.find(p => p.id === selectedPayment)?.processingFee || 0),
        status: 'confirmed' as const,
        orderDate: new Date().toISOString(),
        deliveryAddress: deliveryInfo.address,
        paymentMethod: selectedPayment,
        estimatedTime: '30-45 minutes',
        customerInfo: {
          name: user?.name || guestName || 'Guest',
          email: user?.email || '',
          phone: deliveryInfo.phone
        }
      };

      // Save order to localStorage (in real app, this would be sent to server)
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      existingOrders.push(order);
      localStorage.setItem('orders', JSON.stringify(existingOrders));

      // Clear cart
      clearCart();

      // Close modal and show success
      onSuccess(orderId);
      onClose();

    } catch (error) {
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedMethod = paymentMethods.find(p => p.id === selectedPayment);
  const finalTotal = totalPrice + (selectedMethod?.processingFee || 0);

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
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                  <Lock className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-black ">Secure Payment</h2>
                  <p className="text-sm text-gray-500">Complete your order</p>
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
              {/* Guest Name Input (if not authenticated) */}
              {!user && (
                <div className="mb-6">
                  <h3 className="font-black text-black  mb-4">Your Information</h3>
                  <div>
                    <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-black text-black  placeholder:font-bold placeholder:text-gray-600"
                      style={{ color: '#000000', fontWeight: '900' }}
                    />
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
                <h3 className="font-black text-black  mb-3">Order Summary</h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-700 dark:text-gray-300">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="font-black text-black ">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span className="text-gray-900 ">Total:</span>
                      <span className="text-primary-600">Rs. {totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <h3 className="font-black text-black  mb-4">Choose Payment Method</h3>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <motion.div
                      key={method.id}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                        selectedPayment === method.id
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                      onClick={() => setSelectedPayment(method.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          selectedPayment === method.id
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                        }`}>
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-black ">{method.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                          {method.processingFee > 0 && (
                            <p className="text-xs text-orange-600 font-semibold">
                              +Rs. {method.processingFee.toLocaleString()} processing fee
                            </p>
                          )}
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 ${
                          selectedPayment === method.id
                            ? 'border-primary-600 bg-primary-600'
                            : 'border-gray-300 dark:border-gray-500'
                        }`}>
                          {selectedPayment === method.id && (
                            <CheckCircle className="w-3 h-3 text-white" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Credit Card Details */}
              {selectedPayment === 'credit-card' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-6"
                >
                  <h3 className="font-black text-black  mb-4">Card Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, cardNumber: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-black text-black  placeholder:font-bold placeholder:text-gray-600"
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, expiryDate: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-black text-black  placeholder:font-bold placeholder:text-gray-600"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-black text-black  placeholder:font-bold placeholder:text-gray-600"
                          maxLength={4}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={cardDetails.cardName}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, cardName: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-black text-black  placeholder:font-bold placeholder:text-gray-600"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Security Notice */}
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-600" />
                  <div>
                    <h4 className="font-bold text-green-800 dark:text-green-200">Secure Payment</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Your payment information is encrypted and secure. We never store your card details.
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Total */}
              {selectedMethod && (
                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-black text-black ">Final Total:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      Rs. {finalTotal.toLocaleString()}
                    </span>
                  </div>
                  {selectedMethod.processingFee > 0 && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Includes Rs. {selectedMethod.processingFee.toLocaleString()} processing fee
                    </p>
                  )}
                </div>
              )}

              {/* Pay Button */}
              <motion.button
                onClick={handlePayment}
                disabled={isProcessing || !selectedPayment}
                className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                whileTap={{ scale: isProcessing ? 1 : 0.98 }}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>Pay Rs. {finalTotal.toLocaleString()}</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
