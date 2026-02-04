import React from 'react';

const SkinCare = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-100 to-pink-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Advanced Skin Care
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transform your skin with our advanced skincare solutions. 
              Tailored treatments for every skin type and concern.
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
                title: 'Acne Treatment',
                description: 'Comprehensive acne treatment using medical-grade products and techniques to clear breakouts and prevent future ones.',
                features: ['Deep cleansing', 'Extraction', 'Medicated masks', 'Post-treatment care']
              },
              {
                title: 'Anti-Aging Therapy',
                description: 'Advanced anti-aging treatments to reduce fine lines, wrinkles, and restore youthful radiance.',
                features: ['Peptide therapy', 'Collagen boost', 'Firming treatments', 'Age spot reduction']
              },
              {
                title: 'Sensitive Skin Care',
                description: 'Gentle, soothing treatments designed specifically for sensitive and reactive skin types.',
                features: ['Calming ingredients', 'Hypoallergenic products', 'Gentle techniques', 'Barrier repair']
              },
              {
                title: 'Pigmentation Treatment',
                description: 'Targeted treatments to reduce dark spots, hyperpigmentation, and even out skin tone.',
                features: ['Brightening agents', 'Chemical peels', 'Laser therapy', 'Sun protection']
              }
            ].map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routine Section */}
      <section className="section-padding bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Recommended Skincare Routine
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Cleanse', description: 'Start with a gentle cleanser suitable for your skin type' },
                  { step: '2', title: 'Tone', description: 'Balance your skin\'s pH and prepare for treatment' },
                  { step: '3', title: 'Treat', description: 'Apply targeted serums and treatments' },
                  { step: '4', title: 'Moisturize', description: 'Lock in hydration with a quality moisturizer' },
                  { step: '5', title: 'Protect', description: 'Always finish with SPF during the day' }
                ].map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkinCare;

