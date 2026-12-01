import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactForm { name: string; email: string; subject: string; message: string; }

const Contact: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch { setSubmitStatus('error'); }
    finally { setIsSubmitting(false); }
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

  const contactInfo = [
    { icon: MapPin, title: 'Address', details: ['123 Fine Dining Street', 'Downtown District', 'City, State 12345'], color: 'bg-blue-100 text-blue-600' },
    { icon: Phone, title: 'Phone', details: ['+1 (555) 123-4567', 'Available 9 AM - 9 PM'], color: 'bg-green-100 text-green-600' },
    { icon: Mail, title: 'Email', details: ['info@bellavista.com', 'reservations@bellavista.com'], color: 'bg-purple-100 text-purple-600' },
    { icon: Clock, title: 'Hours', details: ['Monday - Sunday', '5:00 PM - 11:00 PM'], color: 'bg-orange-100 text-orange-600' },
  ];

  const inputClass = "w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-black text-sm sm:text-base placeholder:text-gray-500";

  return (
    <section id="contact" className="py-12 md:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4 md:mb-6">
              Get In Touch
              <span className="block text-gradient">We'd Love to Hear From You</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Have questions about our menu, want to plan a special event, or just want to say hello?
              We're here to help and would love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
            {/* Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-5 sm:p-8 md:p-10">
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-secondary-900 mb-6 md:mb-8">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5 md:mb-2">Full Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className={inputClass} placeholder="Enter your full name" />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5 md:mb-2">Email Address *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className={inputClass} placeholder="your.email@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5 md:mb-2">Subject *</label>
                    <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required className={inputClass} placeholder="What's this about?" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5 md:mb-2">Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleInputChange} required rows={5} className={`${inputClass} resize-none`} placeholder="Tell us more about your inquiry..." />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary-600 text-white py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg hover:bg-primary-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  >
                    {isSubmitting ? (
                      <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Sending...</span></>
                    ) : (
                      <><Send className="w-4 h-4 sm:w-5 sm:h-5" /><span>Send Message</span></>
                    )}
                  </motion.button>
                  {submitStatus === 'success' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start space-x-2 text-green-600 bg-green-50 p-3 sm:p-4 rounded-xl text-sm sm:text-base">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" /><span>Message sent successfully! We'll get back to you within 24 hours.</span>
                    </motion.div>
                  )}
                  {submitStatus === 'error' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start space-x-2 text-red-600 bg-red-50 p-3 sm:p-4 rounded-xl text-sm sm:text-base">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" /><span>Something went wrong. Please try again or call us directly.</span>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div variants={itemVariants} className="space-y-4 md:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 ${info.color} rounded-xl flex items-center justify-center mb-3 md:mb-4`}>
                      <info.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h4 className="text-base sm:text-lg font-semibold text-secondary-900 mb-1 md:mb-2">{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="font-semibold text-gray-800 text-xs sm:text-sm">{detail}</p>
                    ))}
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-5 sm:p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-secondary-900 mb-2">Find Us</h3>
                <p className="font-semibold text-gray-800 mb-3 md:mb-4 text-sm sm:text-base">
                  Located in the heart of downtown, we're easily accessible by car,
                  public transportation, or a pleasant walk through the city center.
                </p>
                <motion.button
                  className="bg-primary-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium hover:bg-primary-700 transition-all duration-300 text-sm sm:text-base"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                >
                  Get Directions
                </motion.button>
              </motion.div>

              <motion.div
                className="bg-white border border-gray-100 shadow-lg rounded-2xl p-5 sm:p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 1 }}
              >
                <h3 className="text-lg sm:text-xl font-semibold text-secondary-900 mb-3 md:mb-4">Need Immediate Assistance?</h3>
                <p className="font-semibold text-gray-800 mb-4 md:mb-6 text-sm sm:text-base">
                  For urgent matters or same-day reservations, please call us directly.
                </p>
                <motion.a
                  href="tel:+15551234567"
                  className="inline-flex items-center space-x-2 bg-primary-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium hover:bg-primary-700 transition-all duration-300 text-sm sm:text-base"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" /><span>Call Now</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
