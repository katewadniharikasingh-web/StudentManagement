import React from 'react';
import { Student } from '../types';

export default function StudentModal({ student, onClose }: { student: Student; onClose: () => void }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog wide" onClick={(e) => e.stopPropagation()}>
        <h2>{student.name}</h2>
        <div className="detail-grid">
          <div><strong>Gender:</strong> {student.gender}</div>
          <div><strong>Date of Birth:</strong> {student.dob}</div>
          <div><strong>Year of Admission:</strong> {student.yearOfAdmission}</div>
          <div><strong>Course:</strong> {student.course}</div>
          <div><strong>Phone:</strong> {student.phone}</div>
          <div><strong>Email:</strong> {student.email}</div>
          <div className="span2">
            <strong>Address:</strong> {student.address.street}, {student.address.city}, {student.address.state} - {student.address.postalCode}
          </div>
        </div>
        <div className="dialog-actions">
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
