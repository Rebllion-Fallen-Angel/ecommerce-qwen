import React from 'react';
import { FiShoppingCart, FiHeart, FiUser, FiSearch, FiMenu, FiX } from 'react-icons/fi';

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [cartItems, setCartItems] = React.useState(3);

  // Mock data for featured products
  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 129.99, image: 'https://placehold.co/300x300?text=Headphones' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://placehold.co/300x300?text=Smart+Watch' },
    { id: 3, name: 'Bluetooth Speaker', price: 89.99, image: 'https://placehold.co/300x300?text=Speaker' },
    { id: 4, name: 'Laptop Stand', price: 49.99, image: 'https://placehold.co/300x300?text=Laptop+Stand' },
  ];

  // Mock data for categories
  const categories = [
    { name: 'Electronics', image: 'https://placehold.co/200x200?text=Electronics' },
    { name: 'Fashion', image: 'https://placehold.co/200x200?text=Fashion' },
    { name: 'Home & Kitchen', image: 'https://placehold.co/200x200?text=Home' },
    { name: 'Beauty', image: 'https://placehold.co/200x200?text=Beauty' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 ">
          <div className="flex items-center justify-between ">
            {/* Logo */}
            <div className="text-2xl font-bold text-indigo-600">Wqen</div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {['Home', 'Products', 'Categories', 'Deals', 'About'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className={`font-medium ${item === 'Home' ? 'text-indigo-600' : 'text-black hover:text-indigo-500'}`}
                >
                  {item}
                </a>
              ))}
            </nav>
            
            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-transparent"
                />
                <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
              </div>
              
              <div className="flex space-x-4">
                <button className="relative p-2 text-gray-600 hover:text-indigo-600">
                  <FiHeart className="text-xl" />
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">2</span>
                </button>
                
                <button className="relative p-2 text-gray-600 hover:text-indigo-600">
                  <FiShoppingCart className="text-xl" />
                  {cartItems > 0 && (
                    <span className="absolute top-0 right-0 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItems}
                    </span>
                  )}
                </button>
                
                <button className="p-2 text-gray-600 hover:text-indigo-600">
                  <FiUser className="text-xl" />
                </button>
              </div>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden p-2 text-gray-600"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="mt-4 md:hidden">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-transparent"
              />
              <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white py-4 px-4 border-t">
            <div className="flex flex-col space-y-4">
              {['Home', 'Products', 'Categories', 'Deals', 'About'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className={`font-medium py-2 ${item === 'Home' ? 'text-indigo-600' : 'text-gray-600'}`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-indigo-500 to-purple-600 py-16 ">
        <div className="container mx-auto px-4 text-center ">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Summer Sale is Live!</h1>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Get up to 50% off on selected items. Free shipping on orders over $50.
          </p>
          <button className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-50 transition duration-300">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50 ">
        <div className="container mx-auto px-4 ">
          <div className="flex justify-between items-center mb-8 ">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <a href="#" className="text-indigo-600 font-medium hover:underline">View All</a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
            {featuredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 "
              >
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-64 object-cover"
                  />
                  <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100">
                    <FiHeart className="text-gray-600" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-indigo-600">${product.price}</span>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-indigo-50 ">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Subscribe to get special offers, free giveaways, and new product updates.
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="grow px-4 py-3 rounded-l-lg border border-r-0 focus:outline-none"
            />
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-r-lg font-medium hover:bg-indigo-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 ">
        <div className="container mx-auto px-4 ">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 ">
            <div>
              <h3 className="text-xl font-bold mb-4">Qwen</h3>
              <p className="text-gray-400">
                Your one-stop destination for all shopping needs. Quality products at affordable prices.
              </p>
            </div>
            
            {['Company', 'Customer Service', 'Contact'].map((section) => (
              <div key={section}>
                <h4 className="font-bold text-lg mb-4">{section}</h4>
                <ul className="space-y-2 text-gray-400">
                  {section === 'Company' && ['About Us', 'Careers', 'Press', 'Blog'].map(item => (
                    <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                  ))}
                  {section === 'Customer Service' && ['Help Center', 'Returns', 'Shipping Info', 'FAQs'].map(item => (
                    <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                  ))}
                  {section === 'Contact' && ['Email: support@Qwen.com', 'Phone: + (885) 70-317-472', 'Live Chat'].map((item, idx) => (
                    <li key={idx}><a href="#" className="hover:text-white">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Qwen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;