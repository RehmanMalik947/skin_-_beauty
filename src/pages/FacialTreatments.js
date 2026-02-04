import React from 'react';

const FacialTreatments = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 to-rose-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Facial Treatments
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Rejuvenate and revitalize your skin with our premium facial treatments. 
              Experience the ultimate in skincare luxury.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: 'Deep Cleansing Facial',
                description: 'Deep pore cleansing to remove impurities and unclog pores. Perfect for oily and combination skin types.',
                price: '$85',
                duration: '60 min'
              },
              {
                title: 'Hydrating Facial',
                description: 'Intensive moisture treatment to restore hydration and plumpness. Ideal for dry and dehydrated skin.',
                price: '$95',
                duration: '75 min'
              },
              {
                title: 'Anti-Aging Facial',
                description: 'Advanced treatment targeting fine lines and wrinkles with collagen-boosting ingredients.',
                price: '$120',
                duration: '90 min'
              },
              {
                title: 'Brightening Facial',
                description: 'Illuminate your complexion and reduce dark spots with vitamin C and brightening agents.',
                price: '$100',
                duration: '75 min'
              }
            ].map((treatment, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">{treatment.title}</h3>
                  <span className="text-pink-600 font-bold text-xl">{treatment.price}</span>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{treatment.description}</p>
                <div className="flex items-center text-gray-500">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{treatment.duration}</span>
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
            Benefits of Facial Treatments
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Deep cleansing and exfoliation',
              'Improved skin texture and tone',
              'Reduced signs of aging',
              'Enhanced hydration and moisture',
              'Reduced acne and breakouts',
              'Relaxation and stress relief'
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FacialTreatments;

