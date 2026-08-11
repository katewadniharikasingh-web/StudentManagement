import React, { useState } from 'react';
import { StudentProvider, useStudents } from './context/StudentContext';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import { Student, StudentInput } from './types';

type View = { mode: 'list' } | { mode: 'add' } | { mode: 'edit'; student: Student };

function Inner() {
  const { addStudent, updateStudent } = useStudents();
  const [view, setView] = useState<View>({ mode: 'list' });

  function handleAdd(s: StudentInput) { addStudent(s); setView({ mode: 'list' }); }
  function handleUpdate(s: StudentInput) {
    if (view.mode === 'edit') updateStudent({ ...s, id: view.student.id });
    setView({ mode: 'list' });
  }

  return (
    <div className="app">
      <header>
        <h1>Student Management</h1>
        {view.mode === 'list' && (
          <button className="btn primary" onClick={() => setView({ mode: 'add' })}>+ Add Student</button>
        )}
      </header>

      {view.mode === 'list' && <StudentList onEdit={(s) => setView({ mode: 'edit', student: s })} />}
      {view.mode === 'add' && <StudentForm onSubmit={handleAdd} onCancel={() => setView({ mode: 'list' })} />}
      {view.mode === 'edit' && (
        <StudentForm initial={view.student} onSubmit={handleUpdate} onCancel={() => setView({ mode: 'list' })} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <StudentProvider>
      <Inner />
    </StudentProvider>
  );
}
