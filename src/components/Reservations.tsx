import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Clock, Users, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';

interface ReservationForm {
  name: string; email: string; phone: string; date: string;
  time: string; guests: number; occasion: string; specialRequests: string;
}

const Reservations: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState<ReservationForm>({ name: '', email: '', phone: '', date: '', time: '', guests: 2, occasion: '', specialRequests: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const timeSlots = ['5:00 PM','5:30 PM','6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM','10:00 PM','10:30 PM'];
  const occasions = ['Birthday','Anniversary','Business Dinner','Date Night','Family Gathering','Celebration','Just Because'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: 2, occasion: '', specialRequests: '' });
    } catch { setSubmitStatus('error'); }
    finally { setIsSubmitting(false); }
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

  const inputClass = "w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-black text-sm sm:text-base placeholder:text-gray-500";

  return (
    <section id="reservations" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4 md:mb-6">
              Reserve Your
              <span className="block text-gradient">Perfect Table</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Book your table at Bella Vista and prepare for an unforgettable dining experience.
              We recommend making reservations in advance to ensure availability.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            {/* Form */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-5 sm:p-8 md:p-10">
              <h3 className="text-xl sm:text-2xl font-serif font-semibold text-secondary-900 mb-6 md:mb-8">Make a Reservation</h3>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className={inputClass} placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className={inputClass} placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className={inputClass} placeholder="your.email@example.com" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />Date *
                    </label>
                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} required min={new Date().toISOString().split('T')[0]} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />Time *
                    </label>
                    <select name="time" value={formData.time} onChange={handleInputChange} required className={inputClass}>
                      <option value="">Select time</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />Guests *
                    </label>
                    <select name="guests" value={formData.guests} onChange={handleInputChange} required className={inputClass}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">Special Occasion</label>
                    <select name="occasion" value={formData.occasion} onChange={handleInputChange} className={inputClass}>
                      <option value="">Select (optional)</option>
                      {occasions.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-800 mb-1.5 md:mb-2">Special Requests</label>
                  <textarea name="specialRequests" value={formData.specialRequests} onChange={handleInputChange} rows={3} className={`${inputClass} resize-none`} placeholder="Any dietary restrictions, allergies, or special requests..." />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary-600 text-white py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg hover:bg-primary-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Processing...</span></>
                  ) : <span>Reserve Table</span>}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 sm:p-4 rounded-xl text-sm sm:text-base">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" /><span>Reservation confirmed! We'll send you a confirmation email shortly.</span>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 sm:p-4 rounded-xl text-sm sm:text-base">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" /><span>Something went wrong. Please try again or call us directly.</span>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact + Notes */}
            <motion.div variants={itemVariants} className="space-y-4 md:space-y-8">
              <div className="bg-white border border-gray-100 shadow-lg rounded-2xl p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-secondary-900 mb-4 md:mb-6">Contact Information</h3>
                <div className="space-y-4 md:space-y-6">
                  {[
                    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', sub: 'Call for immediate assistance' },
                    { icon: Mail, label: 'Email', value: 'reservations@bellavista.com', sub: 'We respond within 2 hours' },
                    { icon: Clock, label: 'Hours', value: 'Monday - Sunday', sub: '5:00 PM - 11:00 PM' },
                  ].map(item => (
                    <div key={item.label} className="flex items-start space-x-3 md:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm sm:text-base">{item.label}</h4>
                        <p className="font-semibold text-gray-700 text-sm sm:text-base">{item.value}</p>
                        <p className="text-xs sm:text-sm font-medium text-gray-700">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-5 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 md:mb-4">Important Notes</h3>
                <ul className="space-y-2 md:space-y-3 font-semibold text-gray-800 text-sm sm:text-base">
                  {[
                    'Reservations are held for 15 minutes past the scheduled time',
                    'Large parties (8+ guests) require 24-hour advance notice',
                    'We accommodate dietary restrictions with advance notice',
                    'Dress code: Smart casual to formal attire',
                  ].map((note, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-1.5 md:mt-2 flex-shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reservations;
