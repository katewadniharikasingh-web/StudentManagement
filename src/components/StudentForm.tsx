import React, { useState } from 'react';
import { Student, StudentInput, COURSES } from '../types';

interface Props {
  initial?: Student;
  onSubmit: (s: StudentInput) => void;
  onCancel: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{10}$/;

const empty: StudentInput = {
  name: '',
  gender: 'Male',
  dob: '',
  yearOfAdmission: new Date().getFullYear(),
  course: COURSES[0],
  address: { street: '', city: '', state: '', postalCode: '' },
  phone: '',
  email: '',
};

export default function StudentForm({ initial, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<StudentInput>(initial ?? empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.dob) e.dob = 'Date of birth is required';
    if (!form.yearOfAdmission || form.yearOfAdmission < 1990 || form.yearOfAdmission > new Date().getFullYear())
      e.yearOfAdmission = 'Enter a valid year';
    if (!form.course) e.course = 'Course is required';
    if (!form.address.street.trim()) e.street = 'Street is required';
    if (!form.address.city.trim()) e.city = 'City is required';
    if (!form.address.state.trim()) e.state = 'State is required';
    if (!form.address.postalCode.trim()) e.postalCode = 'Postal code is required';
    if (!PHONE_RE.test(form.phone)) e.phone = 'Enter a valid 10-digit phone number';
    if (!EMAIL_RE.test(form.email)) e.email = 'Enter a valid email address';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (validate()) onSubmit(form);
  }

  function set<K extends keyof StudentInput>(key: K, value: StudentInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function setAddr(key: keyof StudentInput['address'], value: string) {
    setForm((f) => ({ ...f, address: { ...f.address, [key]: value } }));
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{initial ? 'Edit Student' : 'Add Student'}</h2>

      <label>Name
        <input value={form.name} onChange={(e) => set('name', e.target.value)} />
        {errors.name && <span className="err">{errors.name}</span>}
      </label>

      <label>Gender
        <select value={form.gender} onChange={(e) => set('gender', e.target.value)}>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </label>

      <label>Date of Birth
        <input type="date" value={form.dob} onChange={(e) => set('dob', e.target.value)} />
        {errors.dob && <span className="err">{errors.dob}</span>}
      </label>

      <label>Year of Admission
        <input type="number" value={form.yearOfAdmission} onChange={(e) => set('yearOfAdmission', Number(e.target.value))} />
        {errors.yearOfAdmission && <span className="err">{errors.yearOfAdmission}</span>}
      </label>

      <label>Course
        <select value={form.course} onChange={(e) => set('course', e.target.value)}>
          {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <fieldset>
        <legend>Address</legend>
        <label>Street
          <input value={form.address.street} onChange={(e) => setAddr('street', e.target.value)} />
          {errors.street && <span className="err">{errors.street}</span>}
        </label>
        <label>City
          <input value={form.address.city} onChange={(e) => setAddr('city', e.target.value)} />
          {errors.city && <span className="err">{errors.city}</span>}
        </label>
        <label>State
          <input value={form.address.state} onChange={(e) => setAddr('state', e.target.value)} />
          {errors.state && <span className="err">{errors.state}</span>}
        </label>
        <label>Postal Code
          <input value={form.address.postalCode} onChange={(e) => setAddr('postalCode', e.target.value)} />
          {errors.postalCode && <span className="err">{errors.postalCode}</span>}
        </label>
      </fieldset>

      <label>Phone
        <input value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="10-digit number" />
        {errors.phone && <span className="err">{errors.phone}</span>}
      </label>

      <label>Email
        <input value={form.email} onChange={(e) => set('email', e.target.value)} />
        {errors.email && <span className="err">{errors.email}</span>}
      </label>

      <div className="dialog-actions">
        <button type="submit" className="btn primary">{initial ? 'Save Changes' : 'Add Student'}</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
