import React from 'react';

const HairCare = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 to-purple-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Professional Hair Care
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transform your hair with our expert care and styling services. 
              From treatments to styling, we've got you covered.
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
                title: 'Hair Treatment',
                description: 'Deep conditioning and repair treatments to restore damaged hair and add shine.',
                price: '$75',
                duration: '60 min',
                includes: ['Deep conditioning', 'Hair mask', 'Scalp massage', 'Blow dry']
              },
              {
                title: 'Hair Coloring',
                description: 'Expert color services including highlights, balayage, and full color transformations.',
                price: '$150+',
                duration: '2-3 hours',
                includes: ['Consultation', 'Color application', 'Toning', 'Styling']
              },
              {
                title: 'Haircut & Styling',
                description: 'Professional cuts and styling tailored to your face shape and lifestyle.',
                price: '$60',
                duration: '45 min',
                includes: ['Consultation', 'Precision cut', 'Wash & style', 'Finishing products']
              },
              {
                title: 'Hair Extensions',
                description: 'High-quality hair extensions for length, volume, and style transformation.',
                price: '$300+',
                duration: '3-4 hours',
                includes: ['Color matching', 'Application', 'Blending', 'Styling']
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

      {/* Tips Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Hair Care Tips
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              'Use sulfate-free shampoos for healthier hair',
              'Regular trims prevent split ends',
              'Protect hair from heat styling damage',
              'Deep condition weekly for best results',
              'Avoid over-washing to maintain natural oils',
              'Use a wide-tooth comb on wet hair'
            ].map((tip, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md flex items-start">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HairCare;

