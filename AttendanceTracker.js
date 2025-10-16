import React, { useState } from "react";

function AttendanceTracker() {
  const students = ["Alice", "Bob", "Charlie", "David"];
  const [presentCount, setPresentCount] = useState(0);
  const [attendance, setAttendance] = useState(
    students.reduce((acc, student) => ({ ...acc, [student]: false }), {})
  );

  const handleCheckboxChange = (student) => {
    const updated = { ...attendance, [student]: !attendance[student] };
    setAttendance(updated);

    // Count how many are present
    const count = Object.values(updated).filter(Boolean).length;
    setPresentCount(count);
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Attendance Tracker</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li key={student}>
            <label>
              <input
                type="checkbox"
                checked={attendance[student]}
                onChange={() => handleCheckboxChange(student)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h3>Total Present: {presentCount}</h3>
    </div>
  );
}

export default AttendanceTracker;
