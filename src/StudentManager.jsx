const { useState } = React;

function StudentManager() {
  const initialStudents = [
    { id: 1, name: 'Alice', course: 'Mathematics' },
    { id: 2, name: 'Bob', course: 'Physics' },
    { id: 3, name: 'Charlie', course: 'Chemistry' },
    { id: 4, name: 'Diana', course: 'Biology' },
    { id: 5, name: 'Ethan', course: 'Computer Science' },
  ];

  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent(prev => ({ ...prev, [name]: name === 'id' ? (value === '' ? '' : Number(value)) : value }));
  };

  const handleAdd = () => {
    // Basic validation
    if (newStudent.id === '' || !newStudent.name.trim() || !newStudent.course.trim()) {
      alert('Please fill id, name, and course.');
      return;
    }
    // Check duplicate id
    if (students.some(s => s.id === newStudent.id)) {
      alert('A student with this ID already exists.');
      return;
    }
    setStudents(prev => [...prev, { ...newStudent }]);
    setNewStudent({ id: '', name: '', course: '' });
  };

  const handleDelete = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>

      <div className="form-row">
        <input type="number" name="id" placeholder="ID" value={newStudent.id} onChange={handleChange} />
        <input type="text" name="name" placeholder="Name" value={newStudent.name} onChange={handleChange} />
        <input type="text" name="course" placeholder="Course" value={newStudent.course} onChange={handleChange} />
        <button className="btn" onClick={handleAdd}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td><button className="btn delete" onClick={() => handleDelete(s.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<StudentManager />);
