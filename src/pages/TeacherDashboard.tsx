import React, { useState } from "react";
import {
  Calendar,
  BookOpen,
  Users,
  BarChart3,
  Bell,
  User,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Play,
  Star,
  MapPin,
  Wifi,
  Menu,
  X,
  UserCheck,
  UserX,
  Signal,
  Camera,
  Smartphone,
  QrCode,
  Settings,
  Download,
  Upload,
  Eye,
  MessageSquare,
  Award,
  Target,
  Activity,
} from "lucide-react";

export default function TeacherDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [classroomSignal, setClassroomSignal] = useState(false);

  // Sample data
  const teacherData = {
    name: "Dr. Priya Nair",
    employeeId: "CS2019008",
    department: "Computer Science & Engineering",
    currentClass: "Machine Learning - CS601",
    nextClass: "Data Mining - CS603",
    nextClassTime: "2:30 PM",
    studentsPresent: 42,
    totalStudents: 45,
    attendanceRate: 93.3,
  };

  const todaySchedule = [
    {
      time: "9:00 AM",
      subject: "Machine Learning",
      class: "B.Tech CSE - Sem 6",
      room: "CS-301",
      students: 45,
      present: 42,
      status: "completed",
      attendanceMethod: ["face-recognition", "ble"],
    },
    {
      time: "11:00 AM",
      subject: "Data Structures",
      class: "B.Tech CSE - Sem 4",
      room: "CS-205",
      students: 38,
      present: 35,
      status: "completed",
      attendanceMethod: ["face-recognition", "qr-code"],
    },
    {
      time: "2:30 PM",
      subject: "Data Mining",
      class: "B.Tech CSE - Sem 7",
      room: "CS-Lab2",
      students: 40,
      present: null,
      status: "upcoming",
      attendanceMethod: [],
    },
    {
      time: "4:00 PM",
      subject: "AI Workshop",
      class: "B.Tech CSE - All Sems",
      room: "Auditorium",
      students: 120,
      present: null,
      status: "upcoming",
      attendanceMethod: [],
    },
  ];

  const attendanceAnalytics = {
    weeklyTrend: [
      { day: "Mon", percentage: 95 },
      { day: "Tue", percentage: 88 },
      { day: "Wed", percentage: 92 },
      { day: "Thu", percentage: 87 },
      { day: "Fri", percentage: 90 },
    ],
    topPerformers: [
      { name: "Arjun Sharma", rollNo: "CS2023001", attendance: 98 },
      { name: "Sneha Patel", rollNo: "CS2023015", attendance: 96 },
      { name: "Rahul Kumar", rollNo: "CS2023008", attendance: 94 },
    ],
    lowAttendance: [
      { name: "Vikash Singh", rollNo: "CS2023025", attendance: 65, alerts: 3 },
      { name: "Priya Gupta", rollNo: "CS2023032", attendance: 68, alerts: 2 },
      { name: "Amit Joshi", rollNo: "CS2023019", attendance: 70, alerts: 1 },
    ],
  };

  const recentFeedback = [
    {
      student: "Arjun Sharma",
      rating: 5,
      comment: "Excellent explanation of ML algorithms",
      date: "Mar 15",
    },
    {
      student: "Sneha Patel",
      rating: 4,
      comment: "Good pace, more examples would help",
      date: "Mar 14",
    },
    {
      student: "Rahul Kumar",
      rating: 5,
      comment: "Very clear and engaging lectures",
      date: "Mar 13",
    },
  ];

  const classroomStats = {
    totalClasses: 156,
    averageAttendance: 89.2,
    studentFeedback: 4.7,
    completionRate: 94.5,
  };

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "attendance", label: "Live Attendance", icon: UserCheck },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "feedback", label: "Student Feedback", icon: MessageSquare },
    { id: "students", label: "My Students", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const startClassroomSignal = () => {
    setClassroomSignal(true);
    // Simulate starting BLE signal for attendance
    setTimeout(() => {
      // Auto-stop after demo
    }, 3000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    Good morning, Dr. {teacherData.name.split(" ")[1]}!
                  </h2>
                  <p className="text-green-100">
                    Your next class starts in 30 minutes
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-100">Next Class</p>
                  <p className="text-xl font-semibold">
                    {teacherData.nextClass}
                  </p>
                  <p className="text-green-100">
                    at {teacherData.nextClassTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Today's Attendance</p>
                    <p className="text-2xl font-bold text-green-600">
                      {teacherData.attendanceRate}%
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Students Present</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {teacherData.studentsPresent}/{teacherData.totalStudents}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Feedback Rating</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {classroomStats.studentFeedback}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Classes</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {classroomStats.totalClasses}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Today's Classes
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {todaySchedule.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            item.status === "completed"
                              ? "bg-green-500"
                              : "bg-blue-500"
                          }`}
                        ></div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.subject}
                          </p>
                          <p className="text-sm text-gray-600">
                            {item.class} • {item.room}
                          </p>
                          {item.attendanceMethod.length > 0 && (
                            <div className="flex items-center space-x-2 mt-1">
                              {item.attendanceMethod.includes(
                                "face-recognition"
                              ) && (
                                <div className="flex items-center text-xs text-green-600">
                                  <Camera className="w-3 h-3 mr-1" />
                                  Face
                                </div>
                              )}
                              {item.attendanceMethod.includes("ble") && (
                                <div className="flex items-center text-xs text-blue-600">
                                  <Signal className="w-3 h-3 mr-1" />
                                  BLE
                                </div>
                              )}
                              {item.attendanceMethod.includes("qr-code") && (
                                <div className="flex items-center text-xs text-purple-600">
                                  <QrCode className="w-3 h-3 mr-1" />
                                  QR
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {item.time}
                        </p>
                        {item.present !== null && (
                          <p className="text-sm text-gray-600">
                            {item.present}/{item.students} (
                            {Math.round((item.present / item.students) * 100)}%)
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Student Feedback */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Recent Student Feedback
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentFeedback.map((feedback, index) => (
                    <div
                      key={index}
                      className="border border-gray-100 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900">
                          {feedback.student}
                        </p>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < feedback.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        "{feedback.comment}"
                      </p>
                      <p className="text-xs text-gray-500">{feedback.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "attendance":
        return (
          <div className="space-y-6">
            {/* Live Attendance Control */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Live Attendance Tracking
                </h3>
                <p className="text-gray-600 mt-1">
                  Start classroom signal for automatic attendance
                </p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Control Panel */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">
                          Classroom Signal
                        </p>
                        <p className="text-sm text-gray-600">
                          BLE proximity tracking
                        </p>
                      </div>
                      <button
                        onClick={startClassroomSignal}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          classroomSignal
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                      >
                        {classroomSignal ? "Stop Signal" : "Start Signal"}
                      </button>
                    </div>

                    {/* Attendance Methods */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Camera className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-medium">
                            Face Recognition
                          </span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Active
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Signal className="w-5 h-5 text-blue-600" />
                          <span className="text-sm font-medium">
                            BLE Proximity
                          </span>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            classroomSignal
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {classroomSignal ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <QrCode className="w-5 h-5 text-purple-600" />
                          <span className="text-sm font-medium">
                            QR Code Backup
                          </span>
                        </div>
                        <button className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full hover:bg-purple-200 transition-colors">
                          Generate
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Stats */}
                  <div className="space-y-4">
                    <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                      <p className="text-3xl font-bold text-blue-600 mb-2">
                        {teacherData.studentsPresent}/
                        {teacherData.totalStudents}
                      </p>
                      <p className="text-sm text-blue-800">Students Present</p>
                      <div className="mt-4 bg-blue-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${
                              (teacherData.studentsPresent /
                                teacherData.totalStudents) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <UserCheck className="w-6 h-6 text-green-600 mx-auto mb-2" />
                        <p className="text-lg font-bold text-green-800">38</p>
                        <p className="text-xs text-green-600">Present</p>
                      </div>
                      <div className="text-center p-4 bg-red-50 rounded-lg">
                        <UserX className="w-6 h-6 text-red-600 mx-auto mb-2" />
                        <p className="text-lg font-bold text-red-800">7</p>
                        <p className="text-xs text-red-600">Absent</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "analytics":
        return (
          <div className="space-y-6">
            {/* Attendance Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Trend */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Weekly Attendance Trend
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {attendanceAnalytics.weeklyTrend.map((day, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm font-medium text-gray-700 w-12">
                          {day.day}
                        </span>
                        <div className="flex-1 mx-4">
                          <div className="bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${day.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-12 text-right">
                          {day.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Performers */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Top Performers
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {attendanceAnalytics.topPerformers.map((student, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900">
                            {student.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {student.rollNo}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            {student.attendance}%
                          </p>
                          <Award className="w-4 h-4 text-green-600 ml-auto" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Low Attendance Alerts */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Students Needing Attention
                </h3>
                <p className="text-gray-600 mt-1">
                  Students with attendance below 75%
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {attendanceAnalytics.lowAttendance.map((student, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {student.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {student.rollNo}
                        </p>
                        <p className="text-xs text-red-600 mt-1">
                          {student.alerts} alerts sent
                        </p>
                      </div>
                      <div className="text-right space-y-2">
                        <p className="font-bold text-red-600">
                          {student.attendance}%
                        </p>
                        <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors">
                          Send Alert
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "feedback":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Student Feedback
                </h3>
                <p className="text-gray-600 mt-1">
                  Anonymous feedback from students with ≥70% attendance
                </p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-yellow-800">
                      {classroomStats.studentFeedback}
                    </p>
                    <p className="text-sm text-yellow-600">Average Rating</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <MessageSquare className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-800">127</p>
                    <p className="text-sm text-blue-600">Total Responses</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-800">94%</p>
                    <p className="text-sm text-green-600">Positive Feedback</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {recentFeedback
                    .concat([
                      {
                        student: "Anonymous",
                        rating: 4,
                        comment: "Great use of real-world examples",
                        date: "Mar 12",
                      },
                      {
                        student: "Anonymous",
                        rating: 5,
                        comment: "Concepts are explained very clearly",
                        date: "Mar 11",
                      },
                      {
                        student: "Anonymous",
                        rating: 3,
                        comment: "Could use more interactive sessions",
                        date: "Mar 10",
                      },
                    ])
                    .map((feedback, index) => (
                      <div
                        key={index}
                        className="border border-gray-100 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-gray-900">
                            {feedback.student}
                          </p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < feedback.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          "{feedback.comment}"
                        </p>
                        <p className="text-xs text-gray-500">{feedback.date}</p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div className="p-6">Content for {activeTab}</div>;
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
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">
                  NextLesson
                </span>
                <span className="text-sm text-gray-500 hidden sm:block">
                  Teacher Portal
                </span>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Live Status */}
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full">
                <div
                  className={`w-2 h-2 rounded-full ${
                    classroomSignal
                      ? "bg-green-500 animate-pulse"
                      : "bg-gray-400"
                  }`}
                ></div>
                <span className="text-sm text-green-700 font-medium">
                  {classroomSignal ? "Class Active" : "Offline"}
                </span>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
                <Bell className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile */}
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {teacherData.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {teacherData.department}
                  </p>
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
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
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          ></div>
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="text-lg font-semibold">Menu</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-md text-gray-400 hover:text-gray-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-4">
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? "bg-green-50 text-green-700 border-r-2 border-green-700"
                        : "text-gray-600 hover:bg-gray-50"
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
            {/* Teacher Info */}
            <div className="mb-8 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {teacherData.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {teacherData.employeeId}
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-600">{teacherData.department}</p>

              {/* Quick Actions */}
              <div className="mt-4 space-y-2">
                <button
                  onClick={startClassroomSignal}
                  className={`w-full px-3 py-2 text-sm rounded-lg transition-colors ${
                    classroomSignal
                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                      : "bg-green-100 text-green-700 hover:bg-green-200"
                  }`}
                >
                  {classroomSignal ? "Stop Class Signal" : "Start Class Signal"}
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-green-50 text-green-700 border-r-2 border-green-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {item.id === "attendance" && classroomSignal && (
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-auto"></div>
                  )}
                </button>
              ))}
            </div>

            {/* System Status */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                System Status
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">CCTV System</span>
                  <span className="text-green-600 font-medium">Active</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">BLE Network</span>
                  <span
                    className={`font-medium ${
                      classroomSignal ? "text-green-600" : "text-gray-600"
                    }`}
                  >
                    {classroomSignal ? "Broadcasting" : "Standby"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">Wi-Fi RTT</span>
                  <span className="text-green-600 font-medium">Connected</span>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
