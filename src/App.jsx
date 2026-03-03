import React from "react";

function App() {
  const student = {
    name: "Bhanu Tejaswini",
    regNo: "22CSE1234",
    department: "Computer Science and Engineering",
  };

  const subjects = [
    { name: "Data Structures Algorithms", attendance: 82 },
    { name: "FEDF", attendance: 74 },
    { name: "DDCA", attendance: 58 },
    
  ];

  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navigation Bar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold">Student Attendance Dashboard</h1>
        <div className="mt-2">
          <p><span className="font-semibold">Name:</span> {student.name}</p>
          <p><span className="font-semibold">Register No:</span> {student.regNo}</p>
          <p><span className="font-semibold">Department:</span> {student.department}</p>
        </div>
      </nav>

      {/* Content Section */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300"
          >
            <h2 className="text-xl font-semibold mb-4">{subject.name}</h2>

            <div className="w-full bg-gray-200 rounded-full h-6">
              <div
                className={`${getColor(subject.attendance)} h-6 rounded-full text-white text-center text-sm font-semibold`}
                style={{ width: `${subject.attendance}%` }}
              >
                {subject.attendance}%
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;