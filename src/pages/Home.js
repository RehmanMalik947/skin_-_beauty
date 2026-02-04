import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300 rounded-full blur-3xl"></div>
        </div>
        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-800 mb-6 leading-tight">
                Discover Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">
                  Natural Beauty
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience premium skincare and beauty treatments that enhance your natural glow. 
                Our expert team is dedicated to bringing out the best in you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/contact" className="btn-primary text-center">
                  Book Appointment
                </Link>
                <Link to="/about" className="btn-secondary text-center">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-square bg-gradient-to-br from-pink-200 to-rose-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-gray-700 font-semibold">Premium Beauty</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-pink-400 to-rose-400 rounded-3xl opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
              Our Premium Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our range of professional beauty and skincare services
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Facial Treatments',
                description: 'Rejuvenating facials for glowing, healthy skin',
                icon: '✨',
                link: '/facial-treatments',
                gradient: 'from-pink-500 to-rose-500'
              },
              {
                title: 'Skin Care',
                description: 'Advanced skincare solutions for all skin types',
                icon: '💆',
                link: '/skin-care',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Body Massage',
                description: 'Relaxing and therapeutic body massage treatments',
                icon: '🧘',
                link: '/body-massage',
                gradient: 'from-rose-500 to-pink-500'
              },
              {
                title: 'Hair Care',
                description: 'Professional hair treatments and styling',
                icon: '💇',
                link: '/hair-care',
                gradient: 'from-pink-500 to-purple-500'
              },
              {
                title: 'Makeup Services',
                description: 'Expert makeup for any occasion',
                icon: '💄',
                link: '/makeup-services',
                gradient: 'from-rose-500 to-red-500'
              },
              {
                title: 'Nail Art',
                description: 'Creative and elegant nail art designs',
                icon: '💅',
                link: '/nail-art',
                gradient: 'from-pink-500 to-rose-500'
              }
            ].map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center text-pink-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Certified professionals with years of experience',
                icon: '👩‍⚕️'
              },
              {
                title: 'Premium Products',
                description: 'Only the finest quality beauty products',
                icon: '🌟'
              },
              {
                title: 'Customized Care',
                description: 'Personalized treatments for your unique needs',
                icon: '💖'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Transform Your Beauty?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Book your appointment today and experience the difference of professional beauty care
          </p>
          <Link to="/contact" className="bg-white text-pink-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors inline-block shadow-lg">
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

