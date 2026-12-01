import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, Clock, Plus, Minus, Search, Filter, Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import Cart from './Cart';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  prepTime: string;
  image: string;
  popular?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
}

const Menu: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addItem, getItemQuantity, totalItems, updateQuantity, removeItem } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desi', name: 'Desi Food' },
    { id: 'spicy', name: 'Spicy Food' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'icecream', name: 'Ice Cream' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'softdrinks', name: 'Soft Drinks' },
    { id: 'salads', name: 'Salads' },
    { id: 'soups', name: 'Soups' }
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Truffle Arancini",
      description: "Crispy risotto balls filled with truffle and parmesan, served with arugula salad",
      price: 1800,
      category: "appetizers",
      rating: 4.9,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true,
      vegetarian: true
    },
    {
      id: 2,
      name: "Wagyu Beef Carpaccio",
      description: "Thinly sliced premium wagyu beef with capers, arugula, and parmesan shavings",
      price: 3200,
      category: "appetizers",
      rating: 4.8,
      prepTime: "10 min",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 3,
      name: "Lobster Risotto",
      description: "Creamy arborio rice with fresh lobster, saffron, and aged parmesan",
      price: 4500,
      category: "mains",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true
    },
    {
      id: 4,
      name: "Duck Confit",
      description: "Slow-cooked duck leg with cherry reduction, roasted vegetables, and herb polenta",
      price: 3800,
      category: "mains",
      rating: 4.7,
      prepTime: "30 min",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 6,
      name: "Grilled Salmon",
      description: "Atlantic salmon with lemon butter sauce, roasted asparagus, and wild rice",
      price: 3400,
      category: "mains",
      rating: 4.8,
      prepTime: "22 min",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 7,
      name: "Ribeye Steak",
      description: "12oz prime ribeye with garlic mashed potatoes and seasonal vegetables",
      price: 4800,
      category: "mains",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true
    },
    {
      id: 8,
      name: "Tiramisu Classico",
      description: "Traditional Italian dessert with espresso-soaked ladyfingers and mascarpone",
      price: 1200,
      category: "desserts",
      rating: 4.8,
      prepTime: "5 min",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true,
      vegetarian: true
    },
    {
      id: 9,
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with molten center, vanilla ice cream, and berry coulis",
      price: 1400,
      category: "desserts",
      rating: 4.7,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 10,
      name: "Crème Brûlée",
      description: "Classic vanilla custard with caramelized sugar and fresh berries",
      price: 1100,
      category: "desserts",
      rating: 4.6,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 11,
      name: "Craft Cocktails",
      description: "Signature cocktails made with premium spirits and fresh ingredients",
      price: 1600,
      category: "beverages",
      rating: 4.5,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 12,
      name: "Wine Selection",
      description: "Curated selection of fine wines from around the world",
      price: 1200,
      category: "beverages",
      rating: 4.7,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    // Desi Food
    {
      id: 13,
      name: "Biryani Special",
      description: "Aromatic basmati rice with tender meat, saffron, and exotic spices",
      price: 850,
      category: "desi",
      rating: 4.9,
      prepTime: "35 min",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true
    },
    {
      id: 14,
      name: "Butter Chicken",
      description: "Creamy tomato curry with tender chicken pieces and aromatic spices",
      price: 750,
      category: "desi",
      rating: 4.8,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 15,
      name: "Naan Bread",
      description: "Freshly baked traditional Indian bread with garlic and herbs",
      price: 200,
      category: "desi",
      rating: 4.6,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    // Spicy Food
    {
      id: 16,
      name: "Spicy Thai Curry",
      description: "Hot and aromatic Thai curry with coconut milk and fresh vegetables",
      price: 950,
      category: "spicy",
      rating: 4.7,
      prepTime: "20 min",
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      spicy: true
    },
    {
      id: 17,
      name: "Buffalo Wings",
      description: "Crispy chicken wings with spicy buffalo sauce and blue cheese dip",
      price: 700,
      category: "spicy",
      rating: 4.5,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      spicy: true
    },
    {
      id: 18,
      name: "Jalapeño Poppers",
      description: "Cream cheese stuffed jalapeños wrapped in crispy bacon",
      price: 550,
      category: "spicy",
      rating: 4.4,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      spicy: true
    },
    // Ice Cream
    {
      id: 19,
      name: "Vanilla Bean Ice Cream",
      description: "Rich and creamy vanilla ice cream made with real vanilla beans",
      price: 350,
      category: "icecream",
      rating: 4.6,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 20,
      name: "Chocolate Fudge Sundae",
      description: "Chocolate ice cream with hot fudge, whipped cream, and cherry",
      price: 450,
      category: "icecream",
      rating: 4.8,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true,
      vegetarian: true
    },
    {
      id: 21,
      name: "Strawberry Cheesecake Ice Cream",
      description: "Creamy cheesecake ice cream with fresh strawberry swirls",
      price: 400,
      category: "icecream",
      rating: 4.7,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    // Soft Drinks
    {
      id: 22,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice served chilled",
      price: 250,
      category: "softdrinks",
      rating: 4.5,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 23,
      name: "Mango Lassi",
      description: "Traditional Indian yogurt drink with sweet mango",
      price: 300,
      category: "softdrinks",
      rating: 4.6,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 24,
      name: "Sparkling Water",
      description: "Premium sparkling water with lemon slice",
      price: 150,
      category: "softdrinks",
      rating: 4.3,
      prepTime: "1 min",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    // Salads
    {
      id: 25,
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with parmesan, croutons, and caesar dressing",
      price: 650,
      category: "salads",
      rating: 4.5,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 26,
      name: "Greek Salad",
      description: "Fresh tomatoes, cucumbers, olives, feta cheese, and olive oil",
      price: 750,
      category: "salads",
      rating: 4.7,
      prepTime: "10 min",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 27,
      name: "Quinoa Power Bowl",
      description: "Quinoa with roasted vegetables, avocado, and tahini dressing",
      price: 900,
      category: "salads",
      rating: 4.8,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    // Soups
    {
      id: 28,
      name: "Tomato Basil Soup",
      description: "Creamy tomato soup with fresh basil and croutons",
      price: 500,
      category: "soups",
      rating: 4.6,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      vegetarian: true
    },
    {
      id: 29,
      name: "Chicken Noodle Soup",
      description: "Classic comfort soup with tender chicken and egg noodles",
      price: 600,
      category: "soups",
      rating: 4.7,
      prepTime: "20 min",
      image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65"
    },
    {
      id: 30,
      name: "Lobster Bisque",
      description: "Rich and creamy lobster soup with cognac and cream",
      price: 1200,
      category: "soups",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=65",
      popular: true
    }
  ];

  const filteredItems = menuItems
    .filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = priceFilter === 'all' || 
                          (priceFilter === 'low' && item.price <= 500) ||
                          (priceFilter === 'medium' && item.price > 500 && item.price <= 1500) ||
                          (priceFilter === 'high' && item.price > 1500);
      return matchesCategory && matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });


  const toggleFavorite = (itemId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(itemId)) {
        newFavorites.delete(itemId);
      } else {
        newFavorites.add(itemId);
      }
      return newFavorites;
    });
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="menu" className="py-12 md:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4 md:mb-6">
              Culinary Excellence
              <span className="block text-gradient">In Every Bite</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Discover our carefully crafted menu featuring the finest ingredients,
              traditional techniques, and innovative flavors that define our culinary philosophy.
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div variants={itemVariants} className="mb-6 md:mb-8 space-y-4 md:space-y-6">
            {/* Search */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-sm sm:text-base placeholder:font-semibold"
              />
            </div>

            {/* Price + Sort */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-800 flex-shrink-0" />
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="px-3 sm:px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-gray-800 text-xs sm:text-sm"
                >
                  <option value="all">All Prices</option>
                  <option value="low">Under Rs. 500</option>
                  <option value="medium">Rs. 500 - 1,500</option>
                  <option value="high">Over Rs. 1,500</option>
                </select>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-gray-800 text-xs sm:text-sm"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full font-medium transition-all duration-300 text-xs sm:text-sm md:text-base ${
                    activeCategory === category.id
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-gray-100 text-secondary-700 hover:bg-primary-100 hover:text-primary-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Results Counter */}
          <motion.div variants={itemVariants} className="text-center mb-4 md:mb-6">
            <p className="font-semibold text-gray-800 text-sm sm:text-base">
              Showing {filteredItems.length} of {menuItems.length} items
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </motion.div>

          {/* Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-12"
          >
            <AnimatePresence mode="wait">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="h-40 sm:h-44 md:h-48 relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                      width="400"
                      height="300"
                    />
                    {item.popular && (
                      <div className="absolute top-3 right-3 bg-primary-600 text-white px-2.5 py-1 rounded-full text-xs font-medium">
                        Popular
                      </div>
                    )}
                    <motion.button
                      className="absolute top-3 left-3 p-1.5 sm:p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    >
                      <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${favorites.has(item.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </motion.button>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  </div>

                  <div className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start justify-between mb-2 md:mb-3">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors duration-300 leading-tight pr-2">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-1 text-yellow-500 flex-shrink-0">
                        <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                        <span className="text-xs sm:text-sm font-bold">{item.rating}</span>
                      </div>
                    </div>

                    <p className="font-semibold text-gray-800 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 md:mb-4">
                      {item.vegetarian && (
                        <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-xs font-bold">Vegetarian</span>
                      )}
                      {item.spicy && (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">Spicy</span>
                      )}
                      <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs font-bold flex items-center">
                        <Clock className="w-3 h-3 mr-1" />{item.prepTime}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600">
                        Rs. {item.price.toLocaleString()}
                      </div>
                      <div className="flex items-center space-x-1.5 sm:space-x-2">
                        {getItemQuantity(item.id) > 0 ? (
                          <div className="flex items-center space-x-1 sm:space-x-2">
                            <motion.button
                              onClick={() => updateQuantity(item.id, getItemQuantity(item.id) - 1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 text-gray-800 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                            >
                              <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                            </motion.button>
                            <span className="w-6 sm:w-8 text-center font-bold text-gray-800 text-sm">{getItemQuantity(item.id)}</span>
                            <motion.button
                              onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image })}
                              className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                            >
                              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <motion.button
                            onClick={() => addItem({ id: item.id, name: item.name, price: item.price, image: item.image })}
                            className="bg-primary-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold hover:bg-primary-700 transition-all duration-300 flex items-center space-x-1 sm:space-x-2 text-sm"
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          >
                            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>Add</span>
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </section>
  );
};

export default Menu;
