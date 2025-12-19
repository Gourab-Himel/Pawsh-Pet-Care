// import React, { useState } from 'react';
import { Video, Calendar, Clock, CheckCircle, Star, Play } from 'lucide-react';

const Telehealth = () => {
  // const [selectedVet, setSelectedVet] = useState(null);
  // const [showBooking, setShowBooking] = useState(false);

  const availableVets = [
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      specialty: 'General Practice & Emergency Care',
      rating: 4.9,
      reviews: 156,
      experience: '15+ years',
      nextAvailable: 'Today 2:30 PM',
      price: '$49',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300',
      languages: ['English', 'Spanish'],
      specialties: ['Emergency Care', 'Surgery', 'Internal Medicine']
    },
    {
      id: 2,
      name: 'Dr. James Rodriguez',
      specialty: 'Internal Medicine & Telehealth',
      rating: 4.8,
      reviews: 203,
      experience: '12+ years',
      nextAvailable: 'Today 4:00 PM',
      price: '$45',
      image: 'https://images.pexels.com/photos/6235233/pexels-photo-6235233.jpeg?auto=compress&cs=tinysrgb&w=300',
      languages: ['English', 'Spanish', 'French'],
      specialties: ['Internal Medicine', 'Telehealth', 'Preventive Care']
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      specialty: 'Exotic Pets & Holistic Care',
      rating: 4.7,
      reviews: 89,
      experience: '8+ years',
      nextAvailable: 'Tomorrow 10:00 AM',
      price: '$55',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300',
      languages: ['English', 'Mandarin'],
      specialties: ['Exotic Pets', 'Holistic Care', 'Nutrition']
    }
  ];

  const telehealthFeatures = [
    {
      icon: Video,
      title: 'HD Video Consultations',
      description: 'Crystal clear video calls with professional veterinarians'
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Book appointments that fit your schedule, including evenings and weekends'
    },
    {
      icon: CheckCircle,
      title: 'Prescription Services',
      description: 'Get prescriptions sent directly to your preferred pharmacy'
    },
    {
      icon: Clock,
      title: 'Quick Access',
      description: 'Connect with a vet in as little as 15 minutes for urgent concerns'
    }
  ];

  const consultationTypes = [
    {
      title: 'General Health Consultation',
      duration: '30 minutes',
      price: '$49',
      description: 'Perfect for routine health questions, behavioral concerns, and follow-up care.',
      suitable: ['Health questions', 'Behavioral issues', 'Follow-up visits', 'Medication reviews']
    },
    {
      title: 'Urgent Care Consultation',
      duration: '20 minutes',
      price: '$65',
      description: 'For urgent but non-emergency situations that need immediate attention.',
      suitable: ['Minor injuries', 'Sudden symptoms', 'Medication reactions', 'Urgent concerns']
    },
    {
      title: 'Specialist Consultation',
      duration: '45 minutes',
      price: '$89',
      description: 'Connect with veterinary specialists for complex conditions.',
      suitable: ['Chronic conditions', 'Specialist referrals', 'Second opinions', 'Complex cases']
    }
  ];

  const testimonials = [
    {
      name: 'Lisa Thompson',
      pet: 'Max (Golden Retriever)',
      rating: 5,
      comment: 'Dr. Mitchell was amazing! She diagnosed Max\'s skin condition through video and prescribed the perfect treatment. So convenient!',
      date: '2 days ago'
    },
    {
      name: 'Carlos Rodriguez',
      pet: 'Luna (Cat)',
      rating: 5,
      comment: 'The telehealth consultation saved me a trip to the clinic. Dr. Chen was thorough and gave great advice for Luna\'s diet.',
      date: '1 week ago'
    },
    {
      name: 'Jennifer Kim',
      pet: 'Buddy (Beagle)',
      rating: 5,
      comment: 'Quick, professional, and affordable. Got the help Buddy needed without leaving home. Highly recommend!',
      date: '2 weeks ago'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Veterinary Care
                <span className="block">From Home</span>
              </h1>
              <p className="text-xl text-gray-100 mb-8">
                Connect with certified veterinarians through secure video consultations. 
                Get professional pet care advice without leaving your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Start Consultation
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors flex items-center justify-center">
                  <Play className="h-5 w-5 mr-2" />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4269019/pexels-photo-4269019.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Telehealth consultation"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-purple-600 bg-opacity-20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Telehealth?
            </h2>
            <p className="text-xl text-gray-600">
              Professional veterinary care made convenient and accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {telehealthFeatures.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6"
              >
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Consultation Options
            </h2>
            <p className="text-xl text-gray-600">
              Choose the right type of consultation for your pet's needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultationTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {type.title}
                  </h3>
                  <div className="text-3xl font-bold text-purple-600 mb-1">
                    {type.price}
                  </div>
                  <p className="text-gray-600">{type.duration}</p>
                </div>
                <p className="text-gray-600 mb-6">
                  {type.description}
                </p>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Best for:</h4>
                  <ul className="space-y-2">
                    {type.suitable.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="w-full btn-primary text-white py-3 px-4 rounded-lg font-semibold">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Veterinarians */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available Veterinarians
            </h2>
            <p className="text-xl text-gray-600">
              Connect with experienced, certified veterinarians
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {availableVets.map((vet) => (
              <div
                key={vet.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src={vet.image}
                    alt={vet.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Available Now
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {vet.name}
                  </h3>
                  <p className="text-purple-600 font-medium mb-3">
                    {vet.specialty}
                  </p>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(vet.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-600">
                        {vet.rating} ({vet.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <p><span className="font-medium">Experience:</span> {vet.experience}</p>
                    <p><span className="font-medium">Next Available:</span> {vet.nextAvailable}</p>
                    <p><span className="font-medium">Languages:</span> {vet.languages.join(', ')}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900 mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-1">
                      {vet.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">
                      {vet.price}
                    </span>
                    <button className="btn-primary text-white px-4 py-2 rounded-lg font-medium">
                      Book Consultation
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Telehealth Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to get professional veterinary care from home
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Choose Your Vet
              </h3>
              <p className="text-gray-600">
                Select from our available certified veterinarians based on your needs
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Book & Pay
              </h3>
              <p className="text-gray-600">
                Schedule your consultation and complete secure payment online
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Video Consultation
              </h3>
              <p className="text-gray-600">
                Connect via secure video call at your scheduled time
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Get Treatment Plan
              </h3>
              <p className="text-gray-600">
                Receive professional diagnosis, treatment plan, and prescriptions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Pet Owners Say
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from our telehealth consultations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.comment}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.pet}</div>
                  <div className="text-sm text-gray-500">{testimonial.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Try Telehealth?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Get professional veterinary care from the comfort of your home
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Consultation Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Telehealth;