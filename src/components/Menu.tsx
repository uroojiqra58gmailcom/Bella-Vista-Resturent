import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, Clock, DollarSign, Plus, Minus, Search, Filter, Heart, ShoppingCart } from 'lucide-react';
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
      price: 18,
      category: "appetizers",
      rating: 4.9,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true,
      vegetarian: true
    },
    {
      id: 2,
      name: "Wagyu Beef Carpaccio",
      description: "Thinly sliced premium wagyu beef with capers, arugula, and parmesan shavings",
      price: 32,
      category: "appetizers",
      rating: 4.8,
      prepTime: "10 min",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Lobster Risotto",
      description: "Creamy arborio rice with fresh lobster, saffron, and aged parmesan",
      price: 45,
      category: "mains",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true
    },
    {
      id: 4,
      name: "Duck Confit",
      description: "Slow-cooked duck leg with cherry reduction, roasted vegetables, and herb polenta",
      price: 38,
      category: "mains",
      rating: 4.7,
      prepTime: "30 min",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 6,
      name: "Grilled Salmon",
      description: "Atlantic salmon with lemon butter sauce, roasted asparagus, and wild rice",
      price: 34,
      category: "mains",
      rating: 4.8,
      prepTime: "22 min",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 7,
      name: "Ribeye Steak",
      description: "12oz prime ribeye with garlic mashed potatoes and seasonal vegetables",
      price: 48,
      category: "mains",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true
    },
    {
      id: 8,
      name: "Tiramisu Classico",
      description: "Traditional Italian dessert with espresso-soaked ladyfingers and mascarpone",
      price: 12,
      category: "desserts",
      rating: 4.8,
      prepTime: "5 min",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true,
      vegetarian: true
    },
    {
      id: 9,
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with molten center, vanilla ice cream, and berry coulis",
      price: 14,
      category: "desserts",
      rating: 4.7,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 10,
      name: "Crème Brûlée",
      description: "Classic vanilla custard with caramelized sugar and fresh berries",
      price: 11,
      category: "desserts",
      rating: 4.6,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 11,
      name: "Craft Cocktails",
      description: "Signature cocktails made with premium spirits and fresh ingredients",
      price: 16,
      category: "beverages",
      rating: 4.5,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 12,
      name: "Wine Selection",
      description: "Curated selection of fine wines from around the world",
      price: 12,
      category: "beverages",
      rating: 4.7,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Desi Food
    {
      id: 13,
      name: "Biryani Special",
      description: "Aromatic basmati rice with tender meat, saffron, and exotic spices",
      price: 22,
      category: "desi",
      rating: 4.9,
      prepTime: "35 min",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true
    },
    {
      id: 14,
      name: "Butter Chicken",
      description: "Creamy tomato curry with tender chicken pieces and aromatic spices",
      price: 18,
      category: "desi",
      rating: 4.8,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 15,
      name: "Naan Bread",
      description: "Freshly baked traditional Indian bread with garlic and herbs",
      price: 6,
      category: "desi",
      rating: 4.6,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Spicy Food
    {
      id: 16,
      name: "Spicy Thai Curry",
      description: "Hot and aromatic Thai curry with coconut milk and fresh vegetables",
      price: 20,
      category: "spicy",
      rating: 4.7,
      prepTime: "20 min",
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      spicy: true
    },
    {
      id: 17,
      name: "Buffalo Wings",
      description: "Crispy chicken wings with spicy buffalo sauce and blue cheese dip",
      price: 16,
      category: "spicy",
      rating: 4.5,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      spicy: true
    },
    {
      id: 18,
      name: "Jalapeño Poppers",
      description: "Cream cheese stuffed jalapeños wrapped in crispy bacon",
      price: 12,
      category: "spicy",
      rating: 4.4,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      spicy: true
    },
    // Ice Cream
    {
      id: 19,
      name: "Vanilla Bean Ice Cream",
      description: "Rich and creamy vanilla ice cream made with real vanilla beans",
      price: 8,
      category: "icecream",
      rating: 4.6,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 20,
      name: "Chocolate Fudge Sundae",
      description: "Chocolate ice cream with hot fudge, whipped cream, and cherry",
      price: 10,
      category: "icecream",
      rating: 4.8,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true,
      vegetarian: true
    },
    {
      id: 21,
      name: "Strawberry Cheesecake Ice Cream",
      description: "Creamy cheesecake ice cream with fresh strawberry swirls",
      price: 9,
      category: "icecream",
      rating: 4.7,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    // Soft Drinks
    {
      id: 22,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice served chilled",
      price: 5,
      category: "softdrinks",
      rating: 4.5,
      prepTime: "2 min",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 23,
      name: "Mango Lassi",
      description: "Traditional Indian yogurt drink with sweet mango",
      price: 6,
      category: "softdrinks",
      rating: 4.6,
      prepTime: "3 min",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 24,
      name: "Sparkling Water",
      description: "Premium sparkling water with lemon slice",
      price: 4,
      category: "softdrinks",
      rating: 4.3,
      prepTime: "1 min",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    // Salads
    {
      id: 25,
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with parmesan, croutons, and caesar dressing",
      price: 14,
      category: "salads",
      rating: 4.5,
      prepTime: "8 min",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 26,
      name: "Greek Salad",
      description: "Fresh tomatoes, cucumbers, olives, feta cheese, and olive oil",
      price: 16,
      category: "salads",
      rating: 4.7,
      prepTime: "10 min",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 27,
      name: "Quinoa Power Bowl",
      description: "Quinoa with roasted vegetables, avocado, and tahini dressing",
      price: 18,
      category: "salads",
      rating: 4.8,
      prepTime: "12 min",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    // Soups
    {
      id: 28,
      name: "Tomato Basil Soup",
      description: "Creamy tomato soup with fresh basil and croutons",
      price: 12,
      category: "soups",
      rating: 4.6,
      prepTime: "15 min",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      vegetarian: true
    },
    {
      id: 29,
      name: "Chicken Noodle Soup",
      description: "Classic comfort soup with tender chicken and egg noodles",
      price: 14,
      category: "soups",
      rating: 4.7,
      prepTime: "20 min",
      image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 30,
      name: "Lobster Bisque",
      description: "Rich and creamy lobster soup with cognac and cream",
      price: 24,
      category: "soups",
      rating: 4.9,
      prepTime: "25 min",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      popular: true
    }
  ];

  const filteredItems = menuItems
    .filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = priceFilter === 'all' || 
                          (priceFilter === 'low' && item.price <= 15) ||
                          (priceFilter === 'medium' && item.price > 15 && item.price <= 30) ||
                          (priceFilter === 'high' && item.price > 30);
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
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.span
              className="inline-block bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Our Menu
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-6">
              Culinary Excellence
              <span className="block text-gradient">In Every Bite</span>
            </h2>
            <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover our carefully crafted menu featuring the finest ingredients, 
              traditional techniques, and innovative flavors that define our culinary philosophy.
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            variants={itemVariants}
            className="mb-8 space-y-6"
          >
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold placeholder:font-semibold"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap justify-center gap-4">
              {/* Price Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-gray-800"
                >
                  <option value="all" className="font-semibold text-gray-800">All Prices</option>
                  <option value="low" className="font-semibold text-gray-800">Under $15</option>
                  <option value="medium" className="font-semibold text-gray-800">$15 - $30</option>
                  <option value="high" className="font-semibold text-gray-800">Over $30</option>
                </select>
              </div>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 font-semibold text-gray-800"
              >
                <option value="name" className="font-semibold text-gray-800">Sort by Name</option>
                <option value="price-low" className="font-semibold text-gray-800">Price: Low to High</option>
                <option value="price-high" className="font-semibold text-gray-800">Price: High to Low</option>
                <option value="rating" className="font-semibold text-gray-800">Highest Rated</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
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
          <motion.div
            variants={itemVariants}
            className="text-center mb-6"
          >
            <p className="font-semibold text-gray-700 dark:text-gray-300">
              Showing {filteredItems.length} of {menuItems.length} items
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </motion.div>

          {/* Menu Items Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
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
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden hover-lift"
                >
                  {/* Item Image */}
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.popular && (
                      <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Popular
                      </div>
                    )}
                    <motion.button
                      className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart 
                        className={`w-5 h-5 ${
                          favorites.has(item.id) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-gray-600'
                        }`} 
                      />
                    </motion.button>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                  </div>

                  {/* Item Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors duration-300">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-bold">{item.rating}</span>
                      </div>
                    </div>

                    <p className="font-semibold text-gray-700 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Item Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.vegetarian && (
                        <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-bold">
                          Vegetarian
                        </span>
                      )}
                      {item.spicy && (
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-bold">
                          Spicy
                        </span>
                      )}
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-bold flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {item.prepTime}
                      </span>
                    </div>

                    {/* Price and Add to Cart */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-2xl font-bold text-primary-600">
                        <DollarSign className="w-5 h-5" />
                        {item.price}
                      </div>

                      <div className="flex items-center space-x-2">
                        {getItemQuantity(item.id) > 0 ? (
                          <div className="flex items-center space-x-2">
                            <motion.button
                              onClick={() => {
                                const currentQuantity = getItemQuantity(item.id);
                                updateQuantity(item.id, currentQuantity - 1);
                              }}
                              className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Minus className="w-4 h-4" />
                            </motion.button>
                            <span className="w-8 text-center font-bold text-gray-800">{getItemQuantity(item.id)}</span>
                            <motion.button
                              onClick={() => addItem({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                image: item.image
                              })}
                              className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors duration-300"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Plus className="w-4 h-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <motion.button
                            onClick={() => addItem({
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              image: item.image
                            })}
                            className="bg-primary-600 text-white px-4 py-2 rounded-full font-bold hover:bg-primary-700 transition-all duration-300 flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Plus className="w-4 h-4" />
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

      {/* Cart Modal */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </section>
  );
};

export default Menu;
