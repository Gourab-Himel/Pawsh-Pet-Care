import  { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I create an account on Pawsh?',
          answer: 'Creating an account is simple! Click the "Sign Up" button in the top right corner, fill in your details including your name, email, and password, and you\'ll be ready to start using Pawsh immediately.'
        },
        {
          question: 'Is Pawsh free to use?',
          answer: 'Pawsh offers both free and premium features. Basic services like appointment booking and emergency vet locator are free. Premium features like unlimited telehealth consultations and advanced medical records management require a subscription.'
        },
        {
          question: 'What information do I need to add my pet?',
          answer: 'To add your pet, you\'ll need basic information like their name, species, breed, age, weight, and any existing medical conditions. You can also upload a photo to help veterinarians identify your pet.'
        }
      ]
    },
    {
      category: 'Appointments & Booking',
      questions: [
        {
          question: 'How do I book an appointment?',
          answer: 'After logging in, go to your dashboard and click "Book Appointment". Choose your preferred veterinarian, select an available time slot, and confirm your booking. You\'ll receive a confirmation email with all the details.'
        },
        {
          question: 'Can I reschedule or cancel my appointment?',
          answer: 'Yes, you can reschedule or cancel appointments up to 24 hours before the scheduled time. Go to your dashboard, find the appointment, and click "Reschedule" or "Cancel". Please note that cancellations within 24 hours may incur a fee.'
        },
        {
          question: 'What if I\'m running late for my appointment?',
          answer: 'If you\'re running late, please call the clinic directly or use our in-app messaging feature to notify them. Most clinics can accommodate delays of up to 15 minutes, but longer delays may require rescheduling.'
        }
      ]
    },
    {
      category: 'Telehealth Consultations',
      questions: [
        {
          question: 'How do telehealth consultations work?',
          answer: 'Telehealth consultations are conducted via secure video calls through our platform. You\'ll receive a link to join the consultation at your scheduled time. Make sure you have a stable internet connection and good lighting for the best experience.'
        },
        {
          question: 'What can be treated through telehealth?',
          answer: 'Telehealth is great for follow-up visits, medication consultations, behavioral issues, minor skin conditions, and general health questions. However, physical examinations, vaccinations, and emergency situations require in-person visits.'
        },
        {
          question: 'Are telehealth consultations recorded?',
          answer: 'With your consent, consultations can be recorded for your medical records. This helps maintain continuity of care and allows you to review the veterinarian\'s recommendations later.'
        }
      ]
    },
    {
      category: 'Emergency Services',
      questions: [
        {
          question: 'How do I find emergency veterinary care?',
          answer: 'Use our Emergency Vet Locator feature to find the nearest 24/7 emergency clinic. The tool uses your location to show nearby options with contact information, directions, and current availability status.'
        },
        {
          question: 'What constitutes a pet emergency?',
          answer: 'Pet emergencies include difficulty breathing, severe bleeding, unconsciousness, seizures, suspected poisoning, severe vomiting or diarrhea, inability to urinate, and obvious signs of severe pain. When in doubt, it\'s better to seek immediate care.'
        },
        {
          question: 'Can I get emergency advice through the app?',
          answer: 'While our app can help you locate emergency services, true emergencies require immediate in-person veterinary care. For urgent but non-emergency situations, you can use our telehealth feature to consult with a veterinarian.'
        }
      ]
    },
    {
      category: 'Medical Records & Privacy',
      questions: [
        {
          question: 'How secure are my pet\'s medical records?',
          answer: 'We use enterprise-grade encryption and security measures to protect your pet\'s medical information. All data is stored securely and only accessible to you and authorized veterinary professionals involved in your pet\'s care.'
        },
        {
          question: 'Can I share my pet\'s records with different veterinarians?',
          answer: 'Yes, you can easily share your pet\'s medical records with any veterinarian through our platform. This ensures continuity of care when switching vets or seeking second opinions.'
        },
        {
          question: 'How long are medical records kept?',
          answer: 'Medical records are kept indefinitely as long as your account remains active. If you choose to delete your account, records are retained for 7 years as required by veterinary regulations, then securely deleted.'
        }
      ]
    },
    {
      category: 'Billing & Payments',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay. For subscription services, payments are processed automatically on your billing date.'
        },
        {
          question: 'How does billing work for telehealth consultations?',
          answer: 'Telehealth consultations are billed per session for basic users or included in premium subscriptions. Payment is processed immediately after the consultation, and you\'ll receive a detailed receipt via email.'
        },
        {
          question: 'Can I get a refund if I\'m not satisfied?',
          answer: 'We offer a 30-day money-back guarantee for subscription services. For individual consultations, refunds are considered on a case-by-case basis. Please contact our support team to discuss your specific situation.'
        }
      ]
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Find answers to common questions about Pawsh and our veterinary services.
              Can't find what you're looking for? Contact our support team.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-purple-50 px-6 py-4 border-b border-purple-100">
                  <h2 className="text-xl font-semibold text-purple-900">
                    {category.category}
                  </h2>
                </div>
                <div className="divide-y divide-gray-200">
                  {category.questions.map((item, itemIndex) => {
                    const globalIndex = categoryIndex * 100 + itemIndex;
                    const isOpen = openItems.includes(globalIndex);
                    
                    return (
                      <div key={itemIndex}>
                        <button
                          onClick={() => toggleItem(globalIndex)}
                          className="w-full px-6 py-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-gray-900 pr-4">
                              {item.question}
                            </h3>
                            {isOpen ? (
                              <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                            )}
                          </div>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our support team is here to help you 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="btn-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Contact Support
            </a>
            <a
              href="mailto:support@pawsh.com"
              className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;