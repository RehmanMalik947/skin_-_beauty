import React from 'react';

const MakeupServices = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-100 to-red-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Professional Makeup Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Look stunning for any occasion with our expert makeup artistry. 
              From natural looks to glamorous transformations.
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
                title: 'Bridal Makeup',
                description: 'Complete bridal makeup package for your special day. Includes trial session and touch-up kit.',
                price: '$250',
                duration: '2-3 hours',
                features: ['Trial session', 'Full makeup', 'Hair styling consultation', 'Touch-up kit']
              },
              {
                title: 'Event Makeup',
                description: 'Perfect makeup for parties, proms, and special events. Long-lasting and photo-ready.',
                price: '$120',
                duration: '90 min',
                features: ['Consultation', 'Full face makeup', 'False lashes', 'Setting spray']
              },
              {
                title: 'Natural Makeup',
                description: 'Fresh, natural look that enhances your features without looking overdone.',
                price: '$80',
                duration: '60 min',
                features: ['Light foundation', 'Natural eyes', 'Soft lips', 'Glowing skin']
              },
              {
                title: 'Editorial Makeup',
                description: 'Creative and bold makeup looks for photoshoots and special occasions.',
                price: '$150',
                duration: '2 hours',
                features: ['Creative design', 'Bold colors', 'Photography ready', 'Artistic techniques']
              }
            ].map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-rose-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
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
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-gradient-to-br from-rose-50 to-red-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Premium Makeup Products
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Foundation Collection', description: 'Wide range of shades for all skin tones' },
              { name: 'Eye Shadow Palettes', description: 'Professional quality eyeshadows' },
              { name: 'Lipstick Range', description: 'Long-lasting and vibrant colors' },
              { name: 'Concealers', description: 'Full coverage for flawless skin' },
              { name: 'Mascara & Lashes', description: 'Volume and length enhancing products' },
              { name: 'Setting Sprays', description: 'Make your makeup last all day' }
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MakeupServices;

