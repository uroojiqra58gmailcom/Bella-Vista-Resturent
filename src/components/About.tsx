import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChefHat, Award, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { icon: ChefHat, title: 'Master Chefs', description: 'Our award-winning chefs bring decades of culinary expertise and passion to every dish.' },
    { icon: Award, title: 'Premium Quality', description: 'We source only the finest ingredients from local farms and trusted suppliers worldwide.' },
    { icon: Heart, title: 'Passion & Love', description: 'Every meal is crafted with love and attention to detail, creating memorable dining experiences.' },
    { icon: Users, title: 'Family Tradition', description: 'Three generations of culinary tradition passed down through our family-owned restaurant.' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4 md:mb-6">
              A Culinary Journey Through
              <span className="block text-gradient">Time & Tradition</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              For over three decades, Bella Vista has been the cornerstone of fine dining in our community,
              blending traditional recipes with modern culinary innovation to create unforgettable experiences.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6 md:space-y-8">
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-secondary-900">
                  Our Story Begins in <span className="text-gradient">1985</span>
                </h3>
                <p className="font-semibold text-gray-800 leading-relaxed text-sm sm:text-base">
                  Founded by Chef Marco Rossi, Bella Vista started as a small family restaurant with a simple mission:
                  to serve authentic Italian cuisine made with love and the finest ingredients. What began as a dream
                  has grown into a culinary institution that has delighted thousands of guests.
                </p>
                <p className="font-semibold text-gray-800 leading-relaxed text-sm sm:text-base">
                  Today, under the guidance of Chef Marco's son, Antonio, we continue to honor our heritage while
                  embracing innovation. Our kitchen is a place where traditional techniques meet contemporary creativity,
                  resulting in dishes that tell a story of passion, dedication, and culinary excellence.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="group p-4 md:p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                      <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className="text-base md:text-lg font-semibold text-secondary-900 mb-1 md:mb-2">{feature.title}</h4>
                    <p className="font-semibold text-gray-800 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              variants={itemVariants}
              className="relative lg:sticky lg:top-24 self-start mt-4 lg:mt-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5] relative">
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65"
                    alt="Bella Vista Restaurant Interior"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="750"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <motion.div
                  className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-14 h-14 md:w-20 md:h-20 bg-primary-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 w-12 h-12 md:w-16 md:h-16 bg-secondary-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Heart className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-12 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
          >
            {[
              { number: '35+', label: 'Years of Excellence' },
              { number: '50K+', label: 'Happy Customers' },
              { number: '100+', label: 'Award-Winning Dishes' },
              { number: '24/7', label: 'Fresh Ingredients' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 1.2 + index * 0.1 }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-1 md:mb-2">
                  {stat.number}
                </div>
                <div className="font-bold text-gray-800 text-xs sm:text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
