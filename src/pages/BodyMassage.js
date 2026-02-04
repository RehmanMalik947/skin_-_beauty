import React from 'react';

const BodyMassage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-100 to-pink-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Body Massage Therapy
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Relax, rejuvenate, and restore with our professional massage therapies. 
              Experience ultimate relaxation and wellness.
            </p>
          </div>
        </div>
      </section>

      {/* Massage Types */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: 'Swedish Massage',
                description: 'Classic relaxation massage using long, flowing strokes to reduce stress and tension.',
                price: '$90',
                duration: '60 min',
                benefits: ['Stress relief', 'Improved circulation', 'Muscle relaxation']
              },
              {
                title: 'Deep Tissue Massage',
                description: 'Intensive massage targeting deeper muscle layers to relieve chronic tension and pain.',
                price: '$110',
                duration: '75 min',
                benefits: ['Pain relief', 'Improved flexibility', 'Injury recovery']
              },
              {
                title: 'Hot Stone Massage',
                description: 'Therapeutic massage using heated stones for deep relaxation and muscle relief.',
                price: '$130',
                duration: '90 min',
                benefits: ['Deep relaxation', 'Improved blood flow', 'Toxin release']
              },
              {
                title: 'Aromatherapy Massage',
                description: 'Combines massage with essential oils for enhanced relaxation and healing.',
                price: '$100',
                duration: '75 min',
                benefits: ['Emotional balance', 'Enhanced mood', 'Stress reduction']
              }
            ].map((massage, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">{massage.title}</h3>
                  <span className="text-pink-600 font-bold text-xl">{massage.price}</span>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{massage.description}</p>
                <div className="flex items-center text-gray-500 mb-4">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{massage.duration}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {massage.benefits.map((benefit, idx) => (
                    <span key={idx} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Benefits of Regular Massage
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '💆', title: 'Stress Relief', description: 'Reduce anxiety and promote relaxation' },
              { icon: '🩸', title: 'Better Circulation', description: 'Improve blood flow throughout your body' },
              { icon: '💪', title: 'Pain Management', description: 'Alleviate chronic pain and tension' },
              { icon: '😴', title: 'Better Sleep', description: 'Improve sleep quality and duration' }
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BodyMassage;

