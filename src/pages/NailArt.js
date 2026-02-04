import React from 'react';

const NailArt = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 to-rose-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Creative Nail Art
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Express your style with our stunning nail art designs. 
              From classic to creative, we bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: 'Classic Manicure',
                description: 'Traditional manicure with nail shaping, cuticle care, and polish application.',
                price: '$35',
                duration: '45 min',
                includes: ['Nail shaping', 'Cuticle care', 'Hand massage', 'Polish application']
              },
              {
                title: 'Gel Manicure',
                description: 'Long-lasting gel polish that stays perfect for up to 3 weeks.',
                price: '$50',
                duration: '60 min',
                includes: ['Gel polish', 'UV curing', 'Top coat', 'Nail art option']
              },
              {
                title: 'Acrylic Nails',
                description: 'Strong, durable acrylic extensions for length and strength.',
                price: '$65',
                duration: '90 min',
                includes: ['Nail extensions', 'Shaping', 'Polish', 'Design options']
              },
              {
                title: 'Nail Art Design',
                description: 'Custom nail art designs from simple patterns to intricate artwork.',
                price: '$20+',
                duration: '30-60 min',
                includes: ['Design consultation', 'Custom artwork', 'Multiple techniques', 'Top coat seal']
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                  <span className="text-pink-600 font-bold text-xl">{service.price}</span>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center text-gray-500 mb-4">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{service.duration}</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Includes:</p>
                  <ul className="space-y-1">
                    {service.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Gallery Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Popular Nail Art Styles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'French Manicure', description: 'Classic and elegant timeless style' },
              { name: 'Ombre Nails', description: 'Beautiful gradient color transitions' },
              { name: 'Geometric Designs', description: 'Modern and trendy patterns' },
              { name: 'Floral Art', description: 'Delicate and feminine flower designs' },
              { name: 'Glitter & Sparkle', description: 'Add glamour with glitter accents' },
              { name: 'Minimalist', description: 'Simple and chic modern designs' }
            ].map((style, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">💅</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{style.name}</h3>
                <p className="text-gray-600 text-sm">{style.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NailArt;

