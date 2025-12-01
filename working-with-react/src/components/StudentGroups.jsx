const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" },
];

function StudentGroups() {
  const grouped = students.reduce((acc, student) => {
    acc[student.grade] = acc[student.grade] || [];
    acc[student.grade].push(student);
    return acc;
  }, {});

  const gradeEntries = Object.entries(grouped);

  return (
    <div className="category-stack">
      {gradeEntries.map(([grade, group]) => (
        <div key={grade}>
          <h3>Grade {grade}</h3>
          <ul>
            {group.map((student) => (
              <li key={student.id}>{student.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default StudentGroups;

