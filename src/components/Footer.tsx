import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const footerLinks = {
    restaurant: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Menu', href: '#menu' },
      { name: 'Gallery', href: '#gallery' },
      { name: 'Reservations', href: '#reservations' },
    ],
    services: [
      { name: 'Private Dining', href: '#' },
      { name: 'Catering', href: '#' },
      { name: 'Wine Tasting', href: '#' },
      { name: 'Special Events', href: '#' },
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'FAQ', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

  return (
    <footer className="bg-gradient-to-b from-secondary-900 to-secondary-950 text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-7xl mx-auto"
        >
          {/* Main Content */}
          <div className="py-6 md:py-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
              {/* Brand */}
              <motion.div variants={itemVariants} className="col-span-2 sm:col-span-3 lg:col-span-1">
                <div className="mb-3 md:mb-4">
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-white">Bella Vista</h3>
                  <p className="text-xs md:text-sm font-semibold text-primary-400">Fine Dining</p>
                </div>
                <p className="text-gray-300 leading-relaxed text-xs md:text-sm">
                  Experience the finest culinary journey with authentic flavors,
                  elegant ambiance, and exceptional service that creates unforgettable memories.
                </p>
              </motion.div>

              {/* Restaurant Links */}
              <motion.div variants={itemVariants}>
                <h4 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 text-white">Restaurant</h4>
                <ul className="space-y-1.5 md:space-y-2">
                  {footerLinks.restaurant.map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-xs md:text-sm">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Services Links */}
              <motion.div variants={itemVariants}>
                <h4 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 text-white">Services</h4>
                <ul className="space-y-1.5 md:space-y-2">
                  {footerLinks.services.map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-xs md:text-sm">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Support Links */}
              <motion.div variants={itemVariants}>
                <h4 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 text-white">Support</h4>
                <ul className="space-y-1.5 md:space-y-2">
                  {footerLinks.support.map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-xs md:text-sm">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact Info — 5th Column */}
              <motion.div variants={itemVariants} className="col-span-2 sm:col-span-1">
                <h4 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 text-white">Contact</h4>
                <div className="space-y-2 md:space-y-3">
                  {[
                    { icon: MapPin, text: '123 Fine Dining St, City' },
                    { icon: Phone, text: '+1 (555) 123-4567' },
                    { icon: Mail, text: 'info@bellavista.com' },
                    { icon: Clock, text: 'Mon-Sun: 5:00 PM - 11:00 PM' },
                  ].map(item => (
                    <div key={item.text} className="flex items-start space-x-2 text-gray-300">
                      <item.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm leading-snug">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Newsletter */}
            <motion.div variants={itemVariants} className="mt-5 md:mt-8 pt-4 md:pt-6 border-t border-gray-800">
              <div className="max-w-md mx-auto text-center">
                <h4 className="text-base md:text-lg font-semibold mb-1 md:mb-2">Stay Updated</h4>
                <p className="text-gray-300 text-xs md:text-sm mb-3 md:mb-4">
                  Subscribe to our newsletter for special offers and menu updates.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2.5 sm:py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 text-sm"
                    style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                  />
                  <motion.button
                    className="bg-primary-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium hover:bg-primary-700 transition-all duration-300 text-sm whitespace-nowrap"
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  >
                    Subscribe
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <div className="py-3 md:py-4 border-t border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <motion.div variants={itemVariants} className="flex items-center space-x-1 sm:space-x-2 font-semibold text-gray-400 text-xs sm:text-sm text-center md:text-left">
                <span>© 2024 Bella Vista Restaurant. Made with</span>
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 fill-current flex-shrink-0" />
                <span>for food lovers.</span>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center space-x-3">
                {socialLinks.map(social => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.a>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-3 sm:gap-6 flex-wrap justify-center text-xs sm:text-sm">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
                  <a key={link} href="#" className="font-semibold text-gray-400 hover:text-primary-400 transition-colors duration-300 whitespace-nowrap">
                    {link}
                  </a>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top button is handled by ScrollToTop component */}
    </footer>
  );
};

export default Footer;
