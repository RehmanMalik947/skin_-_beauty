import React from 'react';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-100 to-rose-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              About Skin & Beauty
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Your trusted destination for professional beauty and skincare services. 
              We're passionate about helping you look and feel your best.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded with a passion for beauty and wellness, Skin & Beauty has been serving 
                clients with exceptional care and expertise for over a decade. We believe that 
                everyone deserves to feel confident and beautiful in their own skin.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our team of certified professionals is dedicated to providing personalized 
                treatments using only the finest products and latest techniques. We combine 
                traditional methods with modern innovations to deliver outstanding results.
              </p>
              <p className="text-gray-600 leading-relaxed">
                At Skin & Beauty, we're not just about treatments – we're about creating 
                experiences that make you feel pampered, relaxed, and rejuvenated.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl p-12 text-center shadow-xl">
              <div className="text-8xl mb-6">✨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">10+ Years</h3>
              <p className="text-gray-700">Of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We strive for excellence in every service we provide, ensuring the highest quality standards.',
                icon: '🌟'
              },
              {
                title: 'Care',
                description: 'Your comfort and satisfaction are our top priorities. We treat every client with personalized attention.',
                icon: '💖'
              },
              {
                title: 'Innovation',
                description: 'We stay updated with the latest beauty trends and techniques to offer you the best services.',
                icon: '✨'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-md">
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Meet Our Expert Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Lead Esthetician',
                experience: '15 years',
                specialty: 'Facial Treatments & Skincare'
              },
              {
                name: 'Emily Chen',
                role: 'Master Stylist',
                experience: '12 years',
                specialty: 'Hair Care & Styling'
              },
              {
                name: 'Maria Rodriguez',
                role: 'Makeup Artist',
                experience: '10 years',
                specialty: 'Bridal & Event Makeup'
              }
            ].map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 text-center shadow-lg">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-5xl">👩</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-pink-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-3">{member.experience} of experience</p>
                <p className="text-gray-700 font-medium">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

