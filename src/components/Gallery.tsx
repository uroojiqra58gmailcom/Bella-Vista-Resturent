import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, Share2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());
  const [activeCategory, setActiveCategory] = useState('all');

  const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Elegant Dining Room', description: 'Our main dining area with warm lighting and sophisticated ambiance', category: 'interior' },
    { id: 2, src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Chef in Action', description: 'Our master chef preparing signature dishes with precision and passion', category: 'chef' },
    { id: 4, src: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Wine Cellar', description: 'Extensive collection of fine wines from around the world', category: 'interior' },
    { id: 5, src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Dessert Art', description: 'Artfully crafted desserts that are almost too beautiful to eat', category: 'food' },
    { id: 6, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Garden Terrace', description: 'Outdoor dining area surrounded by lush greenery and fresh herbs', category: 'exterior' },
    { id: 7, src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Seafood Special', description: 'Fresh seafood prepared with Mediterranean flavors and techniques', category: 'food' },
    { id: 8, src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Cocktail Bar', description: 'Sophisticated bar area featuring craft cocktails and premium spirits', category: 'interior' },
    { id: 9, src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Premium Steak', description: 'Perfectly grilled wagyu beef with seasonal accompaniments', category: 'food' },
    { id: 10, src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Kitchen View', description: 'Behind the scenes of our professional kitchen', category: 'chef' },
    { id: 11, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Private Dining', description: 'Intimate private dining room for special occasions', category: 'interior' },
    { id: 12, src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=65', title: 'Artisan Desserts', description: 'Handcrafted desserts made with the finest ingredients', category: 'food' },
  ];

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'interior', name: 'Interior' },
    { id: 'food', name: 'Food' },
    { id: 'chef', name: 'Chef' },
    { id: 'exterior', name: 'Exterior' },
  ];

  const filteredImages = activeCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === activeCategory);

  const toggleLike = (imageId: number) => {
    setLikedImages(prev => {
      const newSet = new Set(prev);
      newSet.has(imageId) ? newSet.delete(imageId) : newSet.add(imageId);
      return newSet;
    });
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      setSelectedImage(filteredImages[(currentIndex + 1) % filteredImages.length].id);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      setSelectedImage(filteredImages[currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1].id);
    }
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

  return (
    <section id="gallery" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white scroll-mt-16">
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
              Visual Feast
              <span className="block text-gradient">Behind the Scenes</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Take a visual journey through our restaurant, from the elegant dining spaces
              to the artistry in our kitchen and the passion behind every dish.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 md:mb-12">
            {categories.map(category => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-secondary-700 hover:bg-primary-100 hover:text-primary-600 shadow-md'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <AnimatePresence mode="wait">
              {filteredImages.map(image => (
                <motion.div
                  key={image.id}
                  variants={itemVariants}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(image.id)}
                  layout
                >
                  <div className="aspect-square relative overflow-hidden">
                    <img src={image.src} alt={image.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" decoding="async" width="500" height="500" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    <motion.button
                      className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={e => { e.stopPropagation(); toggleLike(image.id); }}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    >
                      <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${likedImages.has(image.id) ? 'fill-red-500 text-red-500' : 'text-gray-800'}`} />
                    </motion.button>
                    <motion.button
                      className="absolute top-3 left-3 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={e => e.stopPropagation()}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    >
                      <Share2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-800" />
                    </motion.button>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-base md:text-xl font-semibold text-secondary-900 mb-1 md:mb-2 group-hover:text-primary-600 transition-colors duration-300">
                      {image.title}
                    </h3>
                    <p className="font-semibold text-gray-800 text-xs sm:text-sm leading-relaxed">{image.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (() => {
          const image = galleryImages.find(img => img.id === selectedImage);
          if (!image) return null;
          return (
            <motion.div
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                onClick={e => e.stopPropagation()}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img src={image.src} alt={image.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 sm:p-6 md:p-8">
                  <div className="flex items-start justify-between mb-3 md:mb-4">
                    <div className="flex-1 mr-3">
                      <h3 className="text-lg sm:text-2xl font-semibold text-secondary-900 mb-1 md:mb-2">{image.title}</h3>
                      <p className="font-semibold text-gray-800 leading-relaxed text-sm sm:text-base">{image.description}</p>
                    </div>
                    <motion.button
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300 flex-shrink-0"
                      onClick={() => setSelectedImage(null)}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    >
                      <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
                    </motion.button>
                  </div>
                  <div className="flex items-center justify-between">
                    <motion.button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 transition-colors duration-300 text-sm sm:text-base" onClick={prevImage} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" /><span>Prev</span>
                    </motion.button>
                    <div className="flex items-center space-x-3">
                      <motion.button className="flex items-center space-x-1 text-gray-800 hover:text-red-500 transition-colors duration-300 text-sm sm:text-base" onClick={() => toggleLike(image.id)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${likedImages.has(image.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        <span>{likedImages.has(image.id) ? 'Liked' : 'Like'}</span>
                      </motion.button>
                      <motion.button className="flex items-center space-x-1 text-gray-800 hover:text-primary-600 transition-colors duration-300 text-sm sm:text-base" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Share2 className="w-4 h-4 sm:w-5 sm:h-5" /><span>Share</span>
                      </motion.button>
                    </div>
                    <motion.button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 transition-colors duration-300 text-sm sm:text-base" onClick={nextImage} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <span>Next</span><ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
