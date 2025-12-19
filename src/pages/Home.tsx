import { Link } from "react-router-dom";
import {
  Calendar,
  Video,
  MapPin,
  Shield,
  Star,
  ArrowRight,
  Users
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Calendar,
      title: "24/7 Appointment Booking",
      description:
        "Book appointments anytime, anywhere with our easy-to-use scheduling system.",
    },
    {
      icon: Video,
      title: "Telehealth Consultations",
      description:
        "Connect with certified veterinarians through secure video calls.",
    },
    {
      icon: MapPin,
      title: "Emergency Vet Locator",
      description:
        "Find the nearest emergency veterinary clinic in critical situations.",
    },
    {
      icon: Shield,
      title: "Secure Medical Records",
      description:
        "Access your pet's complete medical history securely from anywhere.",
    },
  ];

  const testimonials = [
    {
      name: "Saif Hossain Jibon",
      pet: "Golden Retriever",
      rating: 5,
      comment:
        "Pawsh made it so easy to find emergency care for Bella at 2 AM. The vet was amazing!",
    },
    {
      name: "Amit Das",
      pet: "Labrador Retriever",
      rating: 5,
      comment:
        "The telehealth consultation saved me a trip to the clinic. Very convenient and professional.",
    },
    {
      name: "Umaiza Islam Zariya",
      pet: "Cat",
      rating: 5,
      comment:
        "Love having all of Max's medical records in one place. The reminders are super helpful!",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Text column - centered vertically */}
            <div className="flex flex-col justify-center animate-fadeInUp">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Your Pet's Health,
                <span className="block">Our Priority</span>
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                Access veterinary care 24/7 with Pawsh. Book appointments,
                consult with vets online, and ensure your furry friends get the
                best care possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="https://calendly.com/saifhossainjibon/30min" target="_blank"
                  className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
                >
                  Book A Call
                </Link>
                <Link
                  to="/emergency"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors text-center"
                >
                  Emergency Care
                </Link>
              </div>
            </div>

            {/* Image column - aligned to bottom */}
            <div className="flex items-end animate-fadeIn"
            >
              <img
                src="/assets/Smiling-lady-home-banner.png"
                alt="Happy pet with owner"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything Your Pet Needs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From routine checkups to emergency care, Pawsh provides
              comprehensive veterinary services designed for modern pet owners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-hover bg-white p-6 rounded-xl shadow-lg border border-gray-100"
              >
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                10K+
              </div>
              <div className="text-gray-600">Happy Pet Owners</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                500+
              </div>
              <div className="text-gray-600">Certified Veterinarians</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                24/7
              </div>
              <div className="text-gray-600">Emergency Support</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">99%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive pet care solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-hover bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl">
              <Calendar className="h-12 w-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Appointment Booking
              </h3>
              <p className="text-gray-600 mb-4">
                Schedule appointments with your preferred veterinarian at your
                convenience.
              </p>
              <Link
                to="/services"
                className="text-purple-600 font-semibold flex items-center hover:text-purple-800"
              >
                Learn More <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="card-hover bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl">
              <Video className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Telehealth Consultations
              </h3>
              <p className="text-gray-600 mb-4">
                Connect with veterinarians remotely for consultations and
                follow-ups.
              </p>
              <Link
                to="/telehealth"
                className="text-green-600 font-semibold flex items-center hover:text-green-800"
              >
                Learn More <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="card-hover bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-xl">
              <MapPin className="h-12 w-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Emergency Care
              </h3>
              <p className="text-gray-600 mb-4">
                Find the nearest emergency veterinary clinic when you need it
                most.
              </p>
              <Link
                to="/emergency"
                className="text-red-600 font-semibold flex items-center hover:text-red-800"
              >
                Learn More <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>


      <section>
        <div className="min-h-screen bg-gray-50 py-16 px-4"
        style={{
       backgroundImage: 'linear-gradient(136deg, #f2fafb 36%, #f7ebed 100%)'
     }}
        >

      <div className="max-w-7xl mx-auto">
        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Images and Decorative Elements */}
          <div className="relative">
            {/* Purple Paw Print Icon */}
            <div className="absolute -top-8 left-1/3 transform -translate-x-1/2 z-10">
              <svg className="w-16 h-16 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9C21.6 9 22 9.4 22 10C22 10.6 21.6 11 21 11C20.4 11 20 10.6 20 10C20 9.4 20.4 9 21 9ZM3 9C3.6 9 4 9.4 4 10C4 10.6 3.6 11 3 11C2.4 11 2 10.6 2 10C2 9.4 2.4 9 3 9ZM6 4C7.1 4 8 4.9 8 6C8 7.1 7.1 8 6 8C4.9 8 4 7.1 4 6C4 4.9 4.9 4 6 4ZM18 4C19.1 4 20 4.9 20 6C20 7.1 19.1 8 18 8C16.9 8 16 7.1 16 6C16 4.9 16.9 4 18 4Z"/>
                <ellipse cx="12" cy="15" rx="5" ry="3"/>
              </svg>
            </div>

            {/* Left Circular Image - Woman with White Dog */}
            <div className="absolute left-0 top-8 z-20">
              <div className="w-34 h-64 mdw-64 md:h-64 rounded-full overflow-hidden border-8 border-white shadow-xl">
                <img 
                  src="/assets/Curly-haired-girl-home.jpg" 
                  alt="Woman with white dog"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Main Central Image - Veterinarian with Puppy */}
            <div className="ml-32 mt-16">
              <div className="w-100 h-100 ">
                <img 
                  src="/assets/Lady-doctor-home.jpg" 
                  alt="Veterinarian with puppy"
                  className="w-full h-full object-contain rounded-full "
                />
              </div>
            </div>

            {/* Experience Badge */}
            <div className="absolute bottom-8 left-8 z-30">
              <div className="bg-orange-400 rounded-full px-8 py-4 shadow-lg">
                <div className="flex items-center space-x-3 text-white">
                  <Users className="w-8 h-8" />
                  <div>
                    <div className="text-3xl font-bold">25+</div>
                    <div className="text-sm">Years of Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:pl-12">
            <div className="space-y-6">
              {/* About Us Label */}
              <div className="text-orange-400 font-semibold text-sm tracking-wide uppercase">
                ABOUT US
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                We are The Best<br />
                For Your Pet Care
              </h2>

              {/* Description Paragraphs */}
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Em ipsum dolor sit amet, consectetur adipiscing elit 
                  sed do eiusmod tempor incididunt ut labore et dolore 
                  magna aliqua nulla.
                </p>
                <p>
                  Ut enim ad minim veniam, quis nostrud exercitation 
                  ullamco laboris nisl ut aliquip commodo.
                </p>
              </div>

              {/* Read More Button */}
              <div className="pt-4">
                <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Read more
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Pet Owners Say
            </h2>
            <p className="text-xl text-gray-600">
              Real stories from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.comment}"</p>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">{testimonial.pet}</div>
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
            Ready to Give Your Pet the Best Care?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Join thousands of pet owners who trust Pawsh for their pet's health
            and wellness.
          </p>
          <Link
            to="https://calendly.com/saifhossainjibon/30min" target="_blank"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            Book A Call <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
