import { Heart, Users, Award, Clock, Shield, Globe } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every pet with the love and care they deserve, as if they were our own.'
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'Your pet\'s medical information is protected with enterprise-grade security.'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Pet emergencies don\'t wait for business hours, and neither do we.'
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'Quality veterinary care should be accessible to all pet owners, everywhere.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Chief Veterinarian',
      image: '/assets/doctor2.jpg',
      bio: '15+ years of veterinary experience specializing in emergency care and surgery.'
    },
    {
      name: 'Dr. James Rodriguez',
      role: 'Senior Veterinarian',
      image: '/assets/doctor1.jpg',
      bio: 'Expert in internal medicine and telehealth consultations with 12 years of experience.'
    },
    {
      name: 'Dr. Emily Chen',
      role: 'Veterinary Specialist',
      image: '/assets/doctor3.avif',
      bio: 'Specializes in exotic pets and preventive care with a focus on holistic treatment.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Pawsh
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              We're on a mission to revolutionize pet healthcare by making quality 
              veterinary services accessible, convenient, and affordable for every pet owner.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Pawsh was founded in 2020 by a team of veterinarians and technology experts 
                who experienced firsthand the challenges pet owners face when seeking quality 
                veterinary care. Late-night emergencies, long wait times, and difficulty 
                accessing medical records inspired us to create a better solution.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Today, we're proud to serve over 10,000 pet owners and work with more than 
                500 certified veterinarians across the country. Our platform has facilitated 
                thousands of consultations, emergency interventions, and routine care appointments.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">10K+</div>
                  <div className="text-gray-600">Pet Owners</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">500+</div>
                  <div className="text-gray-600">Veterinarians</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">50K+</div>
                  <div className="text-gray-600">Consultations</div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/assets/aboutImage.jpg"
                alt="Veterinarian with pets"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                To provide accessible, high-quality veterinary care through innovative 
                technology, ensuring every pet receives the love and medical attention 
                they deserve, regardless of time or location.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg">
                To become the world's most trusted pet healthcare platform, where 
                technology and compassion come together to create a healthier, 
                happier future for pets and their families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6"
              >
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Experienced veterinarians dedicated to your pet's health
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-purple-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600">
              Recognized for excellence in veterinary care and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Best Pet Care App 2023
              </h3>
              <p className="text-gray-600">
                Pet Industry Awards
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Customer Choice Award
              </h3>
              <p className="text-gray-600">
                Veterinary Excellence Society
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Innovation in Healthcare
              </h3>
              <p className="text-gray-600">
                Tech Health Summit 2023
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;