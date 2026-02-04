import React from 'react';

const Products = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 to-rose-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Premium Beauty Products
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover our curated collection of premium beauty and skincare products. 
              Only the finest quality for your beauty routine.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Hydrating Face Serum',
                category: 'Skincare',
                price: '$45',
                description: 'Intensive hydration with hyaluronic acid and vitamin E',
                image: '🧴'
              },
              {
                name: 'Anti-Aging Cream',
                category: 'Skincare',
                price: '$65',
                description: 'Reduce fine lines and wrinkles with retinol and peptides',
                image: '✨'
              },
              {
                name: 'Gentle Cleanser',
                category: 'Skincare',
                price: '$28',
                description: 'Daily cleanser for all skin types, removes impurities gently',
                image: '🧼'
              },
              {
                name: 'Sunscreen SPF 50',
                category: 'Skincare',
                price: '$32',
                description: 'Broad spectrum protection with lightweight formula',
                image: '☀️'
              },
              {
                name: 'Hair Repair Mask',
                category: 'Hair Care',
                price: '$38',
                description: 'Deep conditioning treatment for damaged hair',
                image: '💆'
              },
              {
                name: 'Volumizing Shampoo',
                category: 'Hair Care',
                price: '$24',
                description: 'Adds volume and body to fine, flat hair',
                image: '🧴'
              },
              {
                name: 'Matte Lipstick Set',
                category: 'Makeup',
                price: '$42',
                description: 'Set of 6 long-lasting matte lipstick shades',
                image: '💄'
              },
              {
                name: 'Eyeshadow Palette',
                category: 'Makeup',
                price: '$55',
                description: 'Professional 12-shade palette with matte and shimmer',
                image: '🎨'
              },
              {
                name: 'Nail Polish Collection',
                category: 'Nail Care',
                price: '$35',
                description: 'Set of 10 premium nail polish colors',
                image: '💅'
              }
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group">
                <div className="bg-gradient-to-br from-pink-100 to-rose-100 h-48 flex items-center justify-center">
                  <span className="text-7xl">{product.image}</span>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-pink-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mt-2 mb-2 group-hover:text-pink-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-600">{product.price}</span>
                    <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Why Choose Our Products?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Quality',
                description: 'Only the finest ingredients and formulations',
                icon: '⭐'
              },
              {
                title: 'Expert Tested',
                description: 'All products tested by our professional team',
                icon: '✅'
              },
              {
                title: 'Results Guaranteed',
                description: 'See visible improvements in your skin and beauty',
                icon: '💯'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-md">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;

