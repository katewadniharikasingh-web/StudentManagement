import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Student, StudentInput } from '../types';

const seed: Student[] = [
  { id: '1', name: 'Aarav Sharma', gender: 'Male', dob: '2003-05-12', yearOfAdmission: 2021, course: 'Computer Science', address: { street: '12 MG Road', city: 'Hyderabad', state: 'Telangana', postalCode: '500001' }, phone: '9876543210', email: 'aarav.sharma@example.com' },
  { id: '2', name: 'Priya Nair', gender: 'Female', dob: '2002-11-03', yearOfAdmission: 2020, course: 'Electronics & Communication', address: { street: '45 Park Street', city: 'Kochi', state: 'Kerala', postalCode: '682001' }, phone: '9123456780', email: 'priya.nair@example.com' },
  { id: '3', name: 'Rohan Verma', gender: 'Male', dob: '2004-01-22', yearOfAdmission: 2022, course: 'Mechanical Engineering', address: { street: '9 Lake View', city: 'Pune', state: 'Maharashtra', postalCode: '411001' }, phone: '9988776655', email: 'rohan.verma@example.com' },
  { id: '4', name: 'Sneha Iyer', gender: 'Female', dob: '2003-08-17', yearOfAdmission: 2021, course: 'Business Administration', address: { street: '3 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', postalCode: '600002' }, phone: '9012345678', email: 'sneha.iyer@example.com' },
  { id: '5', name: 'Karan Mehta', gender: 'Male', dob: '2001-03-30', yearOfAdmission: 2019, course: 'Civil Engineering', address: { street: '77 Ring Road', city: 'Ahmedabad', state: 'Gujarat', postalCode: '380001' }, phone: '9345678901', email: 'karan.mehta@example.com' },
];

type Action =
  | { type: 'ADD'; payload: Student }
  | { type: 'UPDATE'; payload: Student }
  | { type: 'DELETE'; payload: string };

function reducer(state: Student[], action: Action): Student[] {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];
    case 'UPDATE':
      return state.map((s) => (s.id === action.payload.id ? action.payload : s));
    case 'DELETE':
      return state.filter((s) => s.id !== action.payload);
    default:
      return state;
  }
}

interface Ctx {
  students: Student[];
  addStudent: (s: StudentInput) => void;
  updateStudent: (s: Student) => void;
  deleteStudent: (id: string) => void;
}

const StudentContext = createContext<Ctx | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, dispatch] = useReducer(reducer, seed);

  const addStudent = (s: StudentInput) =>
    dispatch({ type: 'ADD', payload: { ...s, id: Date.now().toString() } });
  const updateStudent = (s: Student) => dispatch({ type: 'UPDATE', payload: s });
  const deleteStudent = (id: string) => dispatch({ type: 'DELETE', payload: id });

  return (
    <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudents must be used within StudentProvider');
  return ctx;
}
