import { 
  Calendar, 
  Video, 
  MapPin, 
  FileText, 
  Bell, 
  Heart,
  Clock,
  Shield,
  CheckCircle,
  Star
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Calendar,
      title: 'Online Appointment Booking',
      description: 'Schedule appointments with your preferred veterinarian at your convenience.',
      features: [
        'Real-time availability',
        'Automated reminders',
        'Easy rescheduling',
        'Multiple pet management'
      ],
      price: 'Free',
      popular: false
    },
    {
      icon: Video,
      title: 'Telehealth Consultations',
      description: 'Connect with certified veterinarians through secure video calls.',
      features: [
        'HD video consultations',
        'Prescription services',
        'Follow-up care',
        'Recorded sessions'
      ],
      price: '1000Tk/session',
      popular: true
    },
    {
      icon: MapPin,
      title: 'Emergency Vet Locator',
      description: 'Find the nearest emergency veterinary clinic in critical situations.',
      features: [
        'GPS-based location',
        'Real-time availability',
        'Direct calling',
        'Reviews & ratings'
      ],
      price: 'Free',
      popular: false
    },
    {
      icon: FileText,
      title: 'Medical Records Management',
      description: 'Access and manage your pet\'s complete medical history securely.',
      features: [
        'Digital health records',
        'Vaccination tracking',
        'Lab results storage',
        'Multi-vet access'
      ],
      price: '2499Tk/month',
      popular: false
    },
    {
      icon: Bell,
      title: 'Health Reminders',
      description: 'Never miss important vaccinations, medications, or checkups.',
      features: [
        'Vaccination reminders',
        'Medication alerts',
        'Checkup notifications',
        'Custom reminders'
      ],
      price: 'Included',
      popular: false
    },
    {
      icon: Heart,
      title: 'Wellness Plans',
      description: 'Comprehensive health plans tailored to your pet\'s needs.',
      features: [
        'Preventive care',
        'Regular checkups',
        'Discounted services',
        'Priority booking'
      ],
      price: 'From 2000/month',
      popular: true
    }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for occasional pet care needs',
      features: [
        'Appointment booking',
        'Emergency vet locator',
        'Basic health reminders',
        'Community support'
      ],
      buttonText: 'Get Started',
      popular: false
    },
    {
      name: 'Premium',
      price: '2000Tk/month',
      description: 'Comprehensive care for active pet owners',
      features: [
        'Everything in Basic',
        'Unlimited telehealth consultations',
        'Medical records management',
        'Priority support',
        'Advanced health tracking'
      ],
      buttonText: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Family',
      price: '3500/month',
      description: 'Perfect for families with multiple pets',
      features: [
        'Everything in Premium',
        'Up to 5 pets',
        'Family health dashboard',
        'Bulk appointment booking',
        'Dedicated account manager'
      ],
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Comprehensive veterinary services designed to keep your pets healthy, 
              happy, and well-cared for throughout their lives.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for your pet's health and wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`card-hover bg-white p-8 rounded-xl shadow-lg border-2 ${
                  service.popular ? 'border-purple-200 bg-purple-50' : 'border-gray-100'
                }`}
              >
                {service.popular && (
                  <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                    Popular
                  </div>
                )}
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">
                    {service.price}
                  </span>
                  <button className="btn-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
                    <a href="https://calendly.com/saifhossainjibon/30min" target='_blank'>Book Now</a>
                    
                  </button>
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
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Getting started with Pawsh is simple and straightforward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sign Up
              </h3>
              <p className="text-gray-600">
                Create your account and add your pet's information
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Choose Service
              </h3>
              <p className="text-gray-600">
                Select the service you need from our comprehensive offerings
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Connect
              </h3>
              <p className="text-gray-600">
                Book appointments or connect with veterinarians instantly
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Get Care
              </h3>
              <p className="text-gray-600">
                Receive professional veterinary care for your beloved pet
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pricing Plans
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that best fits your pet care needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card-hover bg-white p-8 rounded-xl shadow-lg border-2 ${
                  plan.popular ? 'border-purple-200 bg-purple-50 transform scale-105' : 'border-gray-100'
                }`}
              >
                {plan.popular && (
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 text-center">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {plan.price}
                  </div>
                  <p className="text-gray-600">
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'btn-primary text-white'
                      : 'border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Pawsh?
            </h2>
            <p className="text-xl text-gray-600">
              We're committed to providing the best possible care for your pets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                24/7 Availability
              </h3>
              <p className="text-gray-600">
                Access veterinary care anytime, anywhere. Pet emergencies don't wait for business hours.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Secure & Private
              </h3>
              <p className="text-gray-600">
                Your pet's medical information is protected with enterprise-grade security and encryption.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Expert Veterinarians
              </h3>
              <p className="text-gray-600">
                Connect with certified, experienced veterinarians who truly care about your pet's wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;