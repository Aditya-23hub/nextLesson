import React, { useState } from 'react';
import { 
  Calendar, 
  BookOpen, 
  Users, 
  BarChart3, 
  Bell, 
  User, 
  Clock, 
  Target, 
  Award, 
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Play,
  Star,
  MapPin,
  Wifi,
  Battery,
  Menu,
  X
} from 'lucide-react';

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sample data
  const studentData = {
    name: "Arjun Sharma",
    rollNumber: "CS2023001",
    class: "B.Tech CSE - Semester 6",
    attendance: 87.5,
    todayClasses: 4,
    completedClasses: 2,
    nextClass: "Data Structures - Lab",
    nextClassTime: "2:30 PM"
  };

  const todaySchedule = [
    { time: "9:00 AM", subject: "Machine Learning", teacher: "Dr. Priya Nair", room: "CS-301", status: "completed", attendance: true },
    { time: "11:00 AM", subject: "Database Systems", teacher: "Prof. Raj Kumar", room: "CS-205", status: "completed", attendance: true },
    { time: "2:30 PM", subject: "Data Structures Lab", teacher: "Ms. Anita Singh", room: "CS-Lab2", status: "upcoming", attendance: null },
    { time: "4:00 PM", subject: "Software Engineering", teacher: "Dr. Vikram Joshi", room: "CS-101", status: "upcoming", attendance: null }
  ];

  const recommendations = [
    { type: "quiz", title: "Quick Quiz: Machine Learning Basics", duration: "5 min", subject: "ML", difficulty: "Easy" },
    { type: "reading", title: "Database Normalization Guide", duration: "10 min", subject: "DBMS", difficulty: "Medium" },
    { type: "video", title: "Algorithm Complexity Analysis", duration: "8 min", subject: "DSA", difficulty: "Hard" }
  ];

  const studyGroups = [
    { name: "ML Study Circle", members: 12, nextMeeting: "Today 6:00 PM", location: "Library - Room 3" },
    { name: "DBMS Project Team", members: 5, nextMeeting: "Tomorrow 3:00 PM", location: "CS Lab 1" },
    { name: "Placement Prep Group", members: 25, nextMeeting: "Wed 7:00 PM", location: "Auditorium" }
  ];

  const achievements = [
    { title: "Perfect Attendance", description: "100% attendance for 2 weeks", date: "Mar 15", type: "attendance" },
    { title: "Quiz Master", description: "Scored 95%+ in 5 quizzes", date: "Mar 10", type: "academic" },
    { title: "Study Group Leader", description: "Led 3 successful study sessions", date: "Mar 5", type: "leadership" }
  ];

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle },
    { id: 'recommendations', label: 'Smart Learning', icon: BookOpen },
    { id: 'study-groups', label: 'Study Groups', icon: Users },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome back, {studentData.name.split(' ')[0]}!</h2>
                  <p className="text-blue-100">Ready to learn something new today?</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-blue-100">Next Class</p>
                  <p className="text-xl font-semibold">{studentData.nextClass}</p>
                  <p className="text-blue-100">at {studentData.nextClassTime}</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Attendance</p>
                    <p className="text-2xl font-bold text-green-600">{studentData.attendance}%</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Today's Classes</p>
                    <p className="text-2xl font-bold text-blue-600">{studentData.completedClasses}/{studentData.todayClasses}</p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Study Streak</p>
                    <p className="text-2xl font-bold text-purple-600">12 days</p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Achievements</p>
                    <p className="text-2xl font-bold text-orange-600">{achievements.length}</p>
                  </div>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Today's Schedule</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {todaySchedule.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                        <div>
                          <p className="font-medium text-gray-900">{item.subject}</p>
                          <p className="text-sm text-gray-600">{item.teacher} • {item.room}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{item.time}</p>
                        {item.attendance !== null && (
                          <p className={`text-xs ${item.attendance ? 'text-green-600' : 'text-red-600'}`}>
                            {item.attendance ? 'Present' : 'Absent'}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'recommendations':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Recommended for You</h3>
                <p className="text-gray-600 mt-1">Personalized content based on your interests and goals</p>
              </div>
              <div className="p-6">
                <div className="grid gap-4">
                  {recommendations.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            item.type === 'quiz' ? 'bg-blue-100' : 
                            item.type === 'reading' ? 'bg-green-100' : 'bg-purple-100'
                          }`}>
                            {item.type === 'quiz' ? <Target className="w-5 h-5 text-blue-600" /> :
                             item.type === 'reading' ? <BookOpen className="w-5 h-5 text-green-600" /> :
                             <Play className="w-5 h-5 text-purple-600" />}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            <p className="text-sm text-gray-600">{item.subject} • {item.duration} • {item.difficulty}</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          Start
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'study-groups':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Your Study Groups</h3>
                <p className="text-gray-600 mt-1">Connect with peers and collaborate on projects</p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {studyGroups.map((group, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{group.name}</h4>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <Users className="w-4 h-4 mr-1" />
                            {group.members} members
                          </p>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <Clock className="w-4 h-4 mr-1" />
                            {group.nextMeeting}
                          </p>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <MapPin className="w-4 h-4 mr-1" />
                            {group.location}
                          </p>
                        </div>
                        <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'achievements':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Your Achievements</h3>
                <p className="text-gray-600 mt-1">Milestones and recognition for your hard work</p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          achievement.type === 'attendance' ? 'bg-green-100' :
                          achievement.type === 'academic' ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          <Award className={`w-6 h-6 ${
                            achievement.type === 'attendance' ? 'text-green-600' :
                            achievement.type === 'academic' ? 'text-blue-600' : 'text-purple-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Content for {activeTab}</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">NextLesson</span>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Connection Status */}
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full">
                <Wifi className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">Connected</span>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
                <Bell className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile */}
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-gray-900">{studentData.name}</p>
                  <p className="text-xs text-gray-500">{studentData.rollNumber}</p>
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="text-lg font-semibold">Menu</span>
              <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-md text-gray-400 hover:text-gray-500">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-4">
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {setActiveTab(item.id); setSidebarOpen(false);}}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <nav className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-6">
            {/* Student Info */}
            <div className="mb-8 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{studentData.name}</p>
                  <p className="text-sm text-gray-600">{studentData.rollNumber}</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">{studentData.class}</p>
            </div>

            {/* Navigation */}
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}