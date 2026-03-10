import React from "react";

const subjects = [
  { name: "Mathematics", attendance: 82 },
  { name: "Physics", attendance: 68 },
  { name: "Chemistry", attendance: 55 },
  { name: "English", attendance: 78 },
  { name: "Computer Networks", attendance: 72 },
];

const getColor = (attendance) => {
  if (attendance > 75) return "bg-green-500";
  if (attendance >= 60) return "bg-yellow-400";
  return "bg-red-500";
};

const getStatus = (attendance) => {
  if (attendance > 75) return "Excellent Attendance";
  if (attendance >= 60) return "Need Improvement";
  return "Critical Attendance";
};

const AttendanceDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-5 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            📊 Student Attendance Dashboard
          </h1>

          <div className="mt-4 md:mt-0 bg-white/20 backdrop-blur-md px-6 py-3 rounded-xl text-sm">
            <p><span className="font-semibold">Name:</span> T.Kanthiswarup</p>
            <p><span className="font-semibold">Register No:</span> 2500030952</p>
            <p><span className="font-semibold">Department:</span> Computer Science</p>
          </div>
        </div>
      </nav>

      {/* Cards Section */}
      <main className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transform transition duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-700">
              {subject.name}
            </h2>

            <p className="text-3xl font-bold mt-2 text-gray-900">
              {subject.attendance}%
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className={`${getColor(subject.attendance)} h-3 rounded-full transition-all duration-500`}
                style={{ width: `${subject.attendance}%` }}
              ></div>
            </div>

            <p className="mt-3 text-sm font-medium text-gray-600">
              {getStatus(subject.attendance)}
            </p>
          </div>
        ))}
      </main>
    </div>
  );
};

export default AttendanceDashboard;