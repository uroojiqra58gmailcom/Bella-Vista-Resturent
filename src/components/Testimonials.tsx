import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare, ThumbsUp } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  date: string;
}

const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    { id: 1, name: 'Sarah Johnson', role: 'Food Critic', content: 'Bella Vista exceeded all my expectations. The truffle risotto was absolutely divine, and the service was impeccable. This is what fine dining should be - an experience that engages all your senses.', rating: 5, avatar: 'SJ', date: '2 days ago' },
    { id: 2, name: 'Michael Chen', role: 'Regular Customer', content: "I've been coming here for years, and every visit feels like the first time. The consistency in quality and the warm, welcoming atmosphere make this my go-to restaurant for special occasions.", rating: 5, avatar: 'MC', date: '1 week ago' },
    { id: 3, name: 'Emily Rodriguez', role: 'Chef', content: 'As a fellow chef, I can truly appreciate the artistry and technique that goes into every dish. The attention to detail and the passion for authentic flavors is evident in every bite.', rating: 5, avatar: 'ER', date: '3 days ago' },
    { id: 4, name: 'David Thompson', role: 'Business Owner', content: 'Perfect for business dinners. The elegant ambiance, exceptional service, and outstanding cuisine create the ideal setting for important meetings. Highly recommended!', rating: 5, avatar: 'DT', date: '5 days ago' },
    { id: 5, name: 'Lisa Wang', role: 'Food Blogger', content: 'The presentation of each dish is like a work of art. The flavors are perfectly balanced, and the wine pairings are expertly chosen. This restaurant sets the standard for fine dining.', rating: 5, avatar: 'LW', date: '1 week ago' },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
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
              What Our Guests
              <span className="block text-gradient">Say About Us</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Here's what our valued guests have to say
              about their dining experiences at Bella Vista.
            </p>
          </motion.div>

          {/* Carousel */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12"
                >
                  <div className="text-center">
                    <motion.div
                      className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6"
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    >
                      <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600" />
                    </motion.div>

                    <div className="flex justify-center mb-4 md:mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.1 }}>
                          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current" />
                        </motion.div>
                      ))}
                    </div>

                    <motion.blockquote
                      className="text-base sm:text-lg md:text-xl lg:text-2xl text-secondary-800 leading-relaxed mb-6 md:mb-8 max-w-4xl mx-auto"
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    >
                      "{testimonials[currentIndex].content}"
                    </motion.blockquote>

                    <motion.div
                      className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6"
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-md">
                        {testimonials[currentIndex].avatar}
                      </div>
                      <div className="text-center sm:text-left">
                        <h4 className="text-lg sm:text-xl font-semibold text-secondary-900">{testimonials[currentIndex].name}</h4>
                        <p className="text-primary-600 font-medium text-sm sm:text-base">{testimonials[currentIndex].role}</p>
                        <p className="text-secondary-700 text-xs sm:text-sm">{testimonials[currentIndex].date}</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center mt-6 md:mt-8 space-x-3 md:space-x-4">
              <motion.button
                onClick={() => { setCurrentIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1)); setIsAutoPlaying(false); }}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-50 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-800" />
              </motion.button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => { setCurrentIndex(index); setIsAutoPlaying(false); }}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-primary-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                    whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>

              <motion.button
                onClick={() => { setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1)); setIsAutoPlaying(false); }}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-50 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-800" />
              </motion.button>
            </div>

            <div className="text-center mt-3 md:mt-4">
              <motion.button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${isAutoPlaying ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              >
                {isAutoPlaying ? 'Pause' : 'Play'} Auto-rotation
              </motion.button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="mt-12 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {[
              { number: '4.9', label: 'Average Rating', icon: Star },
              { number: '2,500+', label: 'Happy Reviews', icon: MessageSquare },
              { number: '98%', label: 'Would Recommend', icon: ThumbsUp },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="flex justify-center mb-2 md:mb-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
                    <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-1 md:mb-2">{stat.number}</div>
                <div className="font-bold text-gray-800 text-sm sm:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
