import  { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Calendar, 
  Heart, 
  FileText, 
  Bell, 
  User, 
  Plus,
  MapPin,
  Video,
  Edit,
  Trash2
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const upcomingAppointments = [
    {
      id: 1,
      date: '2024-01-15',
      time: '10:00 AM',
      vet: 'Dr. Sarah Mitchell',
      type: 'Routine Checkup',
      pet: 'Buddy'
    },
    {
      id: 2,
      date: '2024-01-20',
      time: '2:30 PM',
      vet: 'Dr. James Rodriguez',
      type: 'Vaccination',
      pet: 'Buddy'
    }
  ];

  const medicalRecords = [
    {
      id: 1,
      date: '2024-01-10',
      type: 'Vaccination',
      vet: 'Dr. Sarah Mitchell',
      notes: 'Annual vaccination completed. Next due: January 2025'
    },
    {
      id: 2,
      date: '2024-01-05',
      type: 'Checkup',
      vet: 'Dr. Emily Chen',
      notes: 'Routine health examination. All vitals normal.'
    }
  ];

  const reminders = [
    {
      id: 1,
      type: 'Vaccination',
      message: 'Buddy\'s annual vaccination is due in 5 days',
      date: '2024-01-20'
    },
    {
      id: 2,
      type: 'Medication',
      message: 'Give Buddy his heartworm medication',
      date: '2024-01-15'
    }
  ];

  const pets = [
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: '3 years',
      weight: '65 lbs',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Heart },
    { id: 'appointments', name: 'Appointments', icon: Calendar },
    { id: 'records', name: 'Medical Records', icon: FileText },
    { id: 'pets', name: 'My Pets', icon: User },
    { id: 'reminders', name: 'Reminders', icon: Bell }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Upcoming Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingAppointments.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Reminders</p>
              <p className="text-2xl font-bold text-gray-900">{reminders.length}</p>
            </div>
            <Bell className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">My Pets</p>
              <p className="text-2xl font-bold text-gray-900">{pets.length}</p>
            </div>
            <Heart className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Appointments</h3>
          <div className="space-y-3">
            {upcomingAppointments.slice(0, 3).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{appointment.type}</p>
                  <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
                  <p className="text-sm text-gray-600">with {appointment.vet}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-purple-600 hover:text-purple-800">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {medicalRecords.slice(0, 3).map((record) => (
              <div key={record.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <FileText className="h-5 w-5 text-blue-600 mt-1" />
                <div>
                  <p className="font-medium text-gray-900">{record.type}</p>
                  <p className="text-sm text-gray-600">{record.date} - {record.vet}</p>
                  <p className="text-sm text-gray-500">{record.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
        <button className="btn-primary text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Book Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 transition-colors">
          <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Schedule In-Person Visit</p>
        </button>
        <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 transition-colors">
          <Video className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Book Telehealth Consultation</p>
        </button>
        <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 transition-colors">
          <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Find Emergency Care</p>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {upcomingAppointments.map((appointment) => (
            <div key={appointment.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{appointment.type}</h4>
                  <p className="text-sm text-gray-600">
                    {appointment.date} at {appointment.time}
                  </p>
                  <p className="text-sm text-gray-600">
                    {appointment.vet} • {appointment.pet}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-purple-600 hover:text-purple-800 px-3 py-1 border border-purple-600 rounded">
                  Reschedule
                </button>
                <button className="text-red-600 hover:text-red-800 px-3 py-1 border border-red-600 rounded">
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRecords = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Medical Records</h2>
        <button className="btn-primary text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Record
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Buddy's Medical History</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {medicalRecords.map((record) => (
            <div key={record.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{record.type}</h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {record.date} • {record.vet}
                    </p>
                    <p className="text-gray-700">{record.notes}</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPets = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Pets</h2>
        <button className="btn-primary text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Pet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <div key={pet.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={pet.image}
              alt={pet.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{pet.name}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Type:</span> {pet.type}</p>
                <p><span className="font-medium">Breed:</span> {pet.breed}</p>
                <p><span className="font-medium">Age:</span> {pet.age}</p>
                <p><span className="font-medium">Weight:</span> {pet.weight}</p>
              </div>
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700">
                  View Profile
                </button>
                <button className="text-gray-600 hover:text-gray-800 p-2">
                  <Edit className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReminders = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Health Reminders</h2>
        <button className="btn-primary text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Reminder
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Active Reminders</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {reminders.map((reminder) => (
            <div key={reminder.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Bell className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{reminder.type}</h4>
                  <p className="text-gray-600">{reminder.message}</p>
                  <p className="text-sm text-gray-500">Due: {reminder.date}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-green-600 hover:text-green-800 px-3 py-1 border border-green-600 rounded">
                  Mark Done
                </button>
                <button className="text-gray-600 hover:text-gray-800 px-3 py-1 border border-gray-600 rounded">
                  Snooze
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'appointments':
        return renderAppointments();
      case 'records':
        return renderRecords();
      case 'pets':
        return renderPets();
      case 'reminders':
        return renderReminders();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.name}
                className="h-16 w-16 rounded-full object-cover border-4 border-purple-200"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
              <p className="text-gray-600">{user.email}</p>
              {user.loginMethod === 'google' && (
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    Google Account
                  </span>
                </div>
              )}
            </div>
          </div>
          <p className="text-gray-600">Manage your pet's health and appointments</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="bg-white rounded-lg shadow-md p-4">
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-purple-100 text-purple-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <tab.icon className="h-5 w-5" />
                      <span>{tab.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;