import React, { useState } from 'react';
import { FiShoppingCart, FiHeart, FiSearch, FiMenu, FiX, FiUser } from 'react-icons/fi';

const MinimalistHomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Mock data
  const heroProducts = [
    { id: 1, name: 'Organic Cotton T-Shirt', price: 39.00, image: 'https://placehold.co/600x700/e0e0e0/4a4a4a?text=T-Shirt' },
    { id: 2, name: 'Ceramic Table Lamp', price: 85.00, image: 'https://placehold.co/600x700/e0e0e0/4a4a4a?text=Lamp' },
  ];

  const featuredItems = [
    { id: 1, name: 'Linen Throw Pillow', price: 28.00, image: 'https://placehold.co/400x400/f5f5f5/666666?text=Pillow' },
    { id: 2, name: 'Wooden Desk Organizer', price: 42.00, image: 'https://placehold.co/400x400/f5f5f5/666666?text=Organizer' },
    { id: 3, name: 'Handcrafted Ceramic Mug', price: 22.00, image: 'https://placehold.co/400x400/f5f5f5/666666?text=Mug' },
    { id: 4, name: 'Minimalist Wall Clock', price: 65.00, image: 'https://placehold.co/400x400/f5f5f5/666666?text=Clock' },
  ];

  return (
    <div className="font-sans bg-white text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-light tracking-wide">AURA</div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 text-sm">
            {['New', 'Clothing', 'Home', 'Accessories', 'Journal'].map((item) => (
              <a key={item} href="#" className="hover:text-gray-500 transition-colors">
                {item}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <FiSearch className="text-gray-500 hover:text-gray-800 cursor-pointer" size={20} />
            <FiHeart className="text-gray-500 hover:text-gray-800 cursor-pointer" size={20} />
            <div className="relative">
              <FiShoppingCart className="text-gray-500 hover:text-gray-800 cursor-pointer" size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-800 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
            <FiUser className="text-gray-500 hover:text-gray-800 cursor-pointer" size={20} />
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
            <div className="flex flex-col space-y-3 text-sm">
              {['New', 'Clothing', 'Home', 'Accessories', 'Journal'].map((item) => (
                <a key={item} href="#" className="py-2 hover:text-gray-500">
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {heroProducts.map((product) => (
                <div 
                  key={product.id}
                  className="w-full lg:w-1/2 group cursor-pointer"
                >
                  <div className="overflow-hidden rounded-2xl mb-4 transition-transform duration-500 group-hover:scale-[1.02]">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full object-cover"
                    />
                  </div>
                  <h2 className="text-xl font-light mb-1">{product.name}</h2>
                  <p className="text-gray-500">${product.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Banner */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl font-light mb-4">Thoughtfully Designed</h2>
            <p className="text-gray-600 leading-relaxed">
              We believe in slow fashion and sustainable living. Every piece is crafted with care, using natural materials and ethical practices.
            </p>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-light">Curated Selection</h2>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-800 uppercase tracking-wider">
                View All
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredItems.map((item) => (
                <div 
                  key={item.id}
                  className="group cursor-pointer transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden rounded-xl mb-4 aspect-square bg-gray-50">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <h3 className="font-light text-base mb-1">{item.name}</h3>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 border-t border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-xl text-center">
            <h3 className="text-xl font-light mb-3">Join our community</h3>
            <p className="text-gray-600 mb-6">Be the first to know about new arrivals and exclusive offers.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-grow px-4 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
              <button className="px-6 py-3 bg-black text-white rounded-full text-sm hover:bg-gray-800 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 text-sm text-gray-500">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {['Company', 'Customer Care', 'Resources', 'Connect'].map((col) => (
              <div key={col}>
                <h4 className="font-medium text-gray-800 mb-4">{col}</h4>
                <ul className="space-y-2">
                  {Array(4).fill().map((_, i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-gray-800 transition-colors">
                        {col} Link {i + 1}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-gray-100 text-center">
            &copy; {new Date().getFullYear()} AURA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MinimalistHomePage;