import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Users,
  BookOpen,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Copy,
  Bell,
  User,
  Building2,
  Wifi,
  Camera,
  Bluetooth,
  QrCode,
  Activity,
  Star,
  Settings,
  Eye
} from 'lucide-react';

const SchedulePage = () => {
  const [currentView, setCurrentView] = useState('week'); // week, day, month
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit', 'reschedule'

  // Mock schedule data
  const scheduleData = {
    monday: [
      {
        id: 1,
        subject: 'Mathematics',
        class: '10-A',
        teacher: 'Dr. Sarah Johnson',
        room: 'Room 101',
        time: '09:00-10:00',
        status: 'scheduled',
        attendanceMethod: 'face',
        studentsCount: 32,
        type: 'regular'
      },
      {
        id: 2,
        subject: 'Physics',
        class: '11-B',
        teacher: 'Prof. Michael Chen',
        room: 'Lab 201',
        time: '10:00-11:00',
        status: 'ongoing',
        attendanceMethod: 'ble',
        studentsCount: 28,
        type: 'regular'
      },
      {
        id: 3,
        subject: 'Smart Activity',
        class: '12-A',
        teacher: 'AI Assistant',
        room: 'Study Hall',
        time: '11:00-12:00',
        status: 'scheduled',
        attendanceMethod: 'wifi',
        studentsCount: 15,
        type: 'smart-activity'
      }
    ],
    tuesday: [
      {
        id: 4,
        subject: 'Chemistry',
        class: '10-B',
        teacher: 'Ms. Emily Davis',
        room: 'Lab 102',
        time: '09:00-10:00',
        status: 'cancelled',
        attendanceMethod: 'qr',
        studentsCount: 30,
        type: 'regular',
        reason: 'Teacher absent - substitute needed'
      }
    ],
    wednesday: [],
    thursday: [],
    friday: []
  };

  const timeSlots = [
    '08:00-09:00',
    '09:00-10:00', 
    '10:00-11:00',
    '11:00-12:00',
    '12:00-13:00',
    '13:00-14:00',
    '14:00-15:00',
    '15:00-16:00',
    '16:00-17:00'
  ];

  const classrooms = [
    'Room 101', 'Room 102', 'Room 103',
    'Lab 201', 'Lab 202', 'Lab 203',
    'Study Hall', 'Library', 'Auditorium'
  ];

  const teachers = [
    { id: 1, name: 'Dr. Sarah Johnson', subject: 'Mathematics', available: true },
    { id: 2, name: 'Prof. Michael Chen', subject: 'Physics', available: false },
    { id: 3, name: 'Ms. Emily Davis', subject: 'Chemistry', available: true },
    { id: 4, name: 'Mr. James Wilson', subject: 'Biology', available: true }
  ];

  const classes = ['9-A', '9-B', '10-A', '10-B', '11-A', '11-B', '12-A', '12-B'];

  const getStatusColor = (status: any) => {
    switch(status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ongoing': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type: any) => {
    switch(type) {
      case 'regular': return 'bg-blue-50 border-l-4 border-blue-400';
      case 'smart-activity': return 'bg-purple-50 border-l-4 border-purple-400';
      case 'substitute': return 'bg-orange-50 border-l-4 border-orange-400';
      default: return 'bg-gray-50 border-l-4 border-gray-400';
    }
  };

  const getMethodIcon = (method: any) => {
    switch(method) {
      case 'face': return <Camera className="w-3 h-3" />;
      case 'ble': return <Bluetooth className="w-3 h-3" />;
      case 'wifi': return <Wifi className="w-3 h-3" />;
      case 'qr': return <QrCode className="w-3 h-3" />;
      default: return null;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getWeekDates = (date: string | number | Date) => {
    const week = [];
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    for (let i = 0; i < 5; i++) {
      const weekDay = new Date(startOfWeek);
      weekDay.setDate(startOfWeek.getDate() + i);
      week.push(weekDay);
    }
    return week;
  };

  const weekDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const weekDates = getWeekDates(currentDate);

  const ClassCard = ({ classData }) => (
    <div className={`p-3 rounded-lg border ${getTypeColor(classData.type)} hover:shadow-md transition-all cursor-pointer group`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-gray-800 text-sm">{classData.subject}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(classData.status)}`}>
              {classData.status}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <Users className="w-3 h-3" />
              <span>{classData.class} • {classData.studentsCount} students</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <User className="w-3 h-3" />
              <span>{classData.teacher}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <MapPin className="w-3 h-3" />
              <span>{classData.room}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              {getMethodIcon(classData.attendanceMethod)}
              <span className="capitalize">{classData.attendanceMethod} tracking</span>
            </div>
          </div>
          {classData.reason && (
            <div className="mt-2 flex items-center space-x-1 text-xs text-red-600">
              <AlertTriangle className="w-3 h-3" />
              <span>{classData.reason}</span>
            </div>
          )}
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 hover:bg-white rounded">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );

  const AddClassModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Schedule New Class</h3>
          <button 
            onClick={() => setShowModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter subject name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Select class</option>
              {classes.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Teacher</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Select teacher</option>
              {teachers.filter(t => t.available).map(teacher => (
                <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Select room</option>
              {classrooms.map(room => (
                <option key={room} value={room}>{room}</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input 
                type="date" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Select time</option>
                {timeSlots.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Attendance Method</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="face">Face Recognition</option>
              <option value="ble">Bluetooth (BLE)</option>
              <option value="wifi">Wi-Fi Wearables</option>
              <option value="qr">QR Code</option>
            </select>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Schedule Class
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Schedule Management</h1>
              <p className="text-sm text-gray-600 mt-1">{formatDate(currentDate)}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentView('day')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    currentView === 'day' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Day
                </button>
                <button
                  onClick={() => setCurrentView('week')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    currentView === 'week' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setCurrentView('month')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    currentView === 'month' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Month
                </button>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                <span>Add Class</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search classes, teachers, rooms..." 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Upload className="w-4 h-4" />
              <span>Import</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <RefreshCw className="w-4 h-4" />
              <span>Auto-Reschedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="p-6">
        {currentView === 'week' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-6 divide-x divide-gray-200">
              {/* Time Column */}
              <div className="bg-gray-50 p-4">
                <div className="font-medium text-gray-700 mb-4">Time</div>
                <div className="space-y-4">
                  {timeSlots.map(slot => (
                    <div key={slot} className="text-sm text-gray-600 py-6 border-b border-gray-200 last:border-b-0">
                      {slot}
                    </div>
                  ))}
                </div>
              </div>

              {/* Days Columns */}
              {weekDays.map((day, index) => (
                <div key={day} className="p-4">
                  <div className="font-medium text-gray-700 mb-4 capitalize">
                    {day} {weekDates[index] && (
                      <span className="text-sm font-normal text-gray-500">
                        ({weekDates[index].getDate()})
                      </span>
                    )}
                  </div>
                  <div className="space-y-4">
                    {timeSlots.map(slot => (
                      <div key={`${day}-${slot}`} className="min-h-[80px] border-b border-gray-100 last:border-b-0">
                        {scheduleData[day] && scheduleData[day]
                          .filter(cls => cls.time === slot)
                          .map(cls => (
                            <ClassCard key={cls.id} classData={cls} />
                          ))
                        }
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">28</p>
                <p className="text-sm text-gray-600">Total Classes Today</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">25</p>
                <p className="text-sm text-gray-600">Classes Completed</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Activity className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">12</p>
                <p className="text-sm text-gray-600">Smart Activities</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">2</p>
                <p className="text-sm text-gray-600">Conflicts/Issues</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Smart Activities */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Upcoming Smart Activities</h3>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-purple-800">Career Guidance Quiz</span>
              </div>
              <p className="text-sm text-purple-600 mb-2">Class 12-A • Study Hall</p>
              <p className="text-xs text-purple-500">11:00 AM - 12:00 PM</p>
              <p className="text-xs text-purple-500">15 students enrolled</p>
            </div>
            
            <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
              <div className="flex items-center space-x-2 mb-2">
                <BookOpen className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-purple-800">Micro-lesson: Physics</span>
              </div>
              <p className="text-sm text-purple-600 mb-2">Class 11-B • Library</p>
              <p className="text-xs text-purple-500">02:00 PM - 02:30 PM</p>
              <p className="text-xs text-purple-500">8 students enrolled</p>
            </div>
            
            <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-purple-800">Peer Study Group</span>
              </div>
              <p className="text-sm text-purple-600 mb-2">Mixed Classes • Room 103</p>
              <p className="text-xs text-purple-500">03:00 PM - 04:00 PM</p>
              <p className="text-xs text-purple-500">12 students enrolled</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && <AddClassModal />}
    </div>
  );
};

export default SchedulePage;