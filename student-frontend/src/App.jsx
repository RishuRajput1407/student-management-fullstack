import React, { useState, useEffect } from 'react';
import ReadStudents from './components/ReadStudents';
import CreateStudent from './components/CreateStudent';
import UpdateStudent from './components/UpdateStudent';
import DeleteStudent from './components/DeleteStudent';
import './App.css';

const API_URL = 'http://localhost:3000/students';

const App = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState('read'); 
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async (newStudent) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newStudent.name,
          email: newStudent.email,
          age: Number(newStudent.age)
        })
      });
      if (response.ok) {
        fetchStudents();
        setView('read');
      }
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  const handleUpdate = async (updatedStudent) => {
    try {
      const response = await fetch(`${API_URL}/${updatedStudent.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedStudent.name,
          email: updatedStudent.email,
          age: Number(updatedStudent.age)
        })
      });
      if (response.ok) {
        fetchStudents(); 
        setView('read');
      }
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchStudents();
        setView('read');
      }
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  return (
    <div className="app-container">
      <h1>Student Management System</h1>
      
      {isLoading ? (
        <p style={{ textAlign: 'center' }}>Loading data from Database...</p>
      ) : (
        <>
          {view === 'read' && (
             <ReadStudents 
               students={students} 
               onCreate={() => setView('create')}
               onEdit={(student) => { setSelectedStudent(student); setView('update'); }}
               onDelete={(student) => { setSelectedStudent(student); setView('delete'); }}
             />
          )}
          {view === 'create' && <CreateStudent onSave={handleAdd} onCancel={() => setView('read')} />}
          {view === 'update' && <UpdateStudent student={selectedStudent} onSave={handleUpdate} onCancel={() => setView('read')} />}
          {view === 'delete' && <DeleteStudent student={selectedStudent} onConfirm={handleDelete} onCancel={() => setView('read')} />}
        </>
      )}
    </div>
  );
};

export default App;