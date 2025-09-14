import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChefHat, Award, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: ChefHat,
      title: "Master Chefs",
      description: "Our award-winning chefs bring decades of culinary expertise and passion to every dish."
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "We source only the finest ingredients from local farms and trusted suppliers worldwide."
    },
    {
      icon: Heart,
      title: "Passion & Love",
      description: "Every meal is crafted with love and attention to detail, creating memorable dining experiences."
    },
    {
      icon: Users,
      title: "Family Tradition",
      description: "Three generations of culinary tradition passed down through our family-owned restaurant."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.span
              className="inline-block bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              About Bella Vista
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-6">
              A Culinary Journey Through
              <span className="block text-gradient">Time & Tradition</span>
            </h2>
            <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              For over three decades, Bella Vista has been the cornerstone of fine dining in our community, 
              blending traditional recipes with modern culinary innovation to create unforgettable experiences.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-semibold text-secondary-900">
                  Our Story Begins in 1985
                </h3>
                <p className="font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                  Founded by Chef Marco Rossi, Bella Vista started as a small family restaurant with a simple mission: 
                  to serve authentic Italian cuisine made with love and the finest ingredients. What began as a dream 
                  has grown into a culinary institution that has delighted thousands of guests.
                </p>
                <p className="font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                  Today, under the guidance of Chef Marco's son, Antonio, we continue to honor our heritage while 
                  embracing innovation. Our kitchen is a place where traditional techniques meet contemporary creativity, 
                  resulting in dishes that tell a story of passion, dedication, and culinary excellence.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="group p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover-lift"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                      <feature.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className="text-lg font-semibold text-secondary-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="font-semibold text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image with 3D Effect */}
            <motion.div
              variants={itemVariants}
              className="relative perspective"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                {/* Main Image Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl transform-3d">
                  <div className="aspect-[4/5] relative">
                    <img 
                      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Bella Vista Restaurant Interior"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  </div>
                  
                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Award className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <motion.div
                    className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Heart className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 glass rounded-3xl pointer-events-none opacity-20"></div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "35+", label: "Years of Excellence" },
              { number: "50K+", label: "Happy Customers" },
              { number: "100+", label: "Award-Winning Dishes" },
              { number: "24/7", label: "Fresh Ingredients" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 1.2 + index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="font-bold text-gray-700 dark:text-gray-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
