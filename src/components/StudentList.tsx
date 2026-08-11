import React, { useMemo, useState } from 'react';
import { Student, COURSES } from '../types';
import { useStudents } from '../context/StudentContext';
import ConfirmDialog from './ConfirmDialog';
import StudentModal from './StudentModal';

type SortKey = 'name' | 'course' | 'yearOfAdmission';

const PAGE_SIZE = 5;

export default function StudentList({ onEdit }: { onEdit: (s: Student) => void }) {
  const { students, deleteStudent } = useStudents();
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const [viewing, setViewing] = useState<Student | null>(null);
  const [deleting, setDeleting] = useState<Student | null>(null);

  const years = useMemo(
    () => Array.from(new Set(students.map((s) => s.yearOfAdmission))).sort((a, b) => b - a),
    [students]
  );

  const filtered = useMemo(() => {
    let list = students.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.course.toLowerCase().includes(search.toLowerCase())
    );
    if (courseFilter) list = list.filter((s) => s.course === courseFilter);
    if (yearFilter) list = list.filter((s) => s.yearOfAdmission === Number(yearFilter));
    list = [...list].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number);
      return sortAsc ? cmp : -cmp;
    });
    return list;
  }, [students, search, courseFilter, yearFilter, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
    setPage(1);
  }

  function header(key: SortKey, label: string) {
    return (
      <th onClick={() => toggleSort(key)} className="sortable">
        {label}{sortKey === key ? (sortAsc ? ' ▲' : ' ▼') : ''}
      </th>
    );
  }

  return (
    <div className="card">
      <div className="toolbar">
        <input
          placeholder="Search by name or course..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <select value={courseFilter} onChange={(e) => { setCourseFilter(e.target.value); setPage(1); }}>
          <option value="">All Courses</option>
          {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={yearFilter} onChange={(e) => { setYearFilter(e.target.value); setPage(1); }}>
          <option value="">All Years</option>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            {header('name', 'Name')}
            {header('course', 'Course')}
            {header('yearOfAdmission', 'Year')}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.length === 0 && (
            <tr><td colSpan={4} className="empty">No students found.</td></tr>
          )}
          {pageItems.map((s) => (
            <tr key={s.id}>
              <td className="link" onClick={() => setViewing(s)}>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.yearOfAdmission}</td>
              <td>
                <button className="btn small" onClick={() => onEdit(s)}>Edit</button>
                <button className="btn small danger" onClick={() => setDeleting(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button className="btn small" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button className="btn small" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>

      {viewing && <StudentModal student={viewing} onClose={() => setViewing(null)} />}
      {deleting && (
        <ConfirmDialog
          message={`Delete ${deleting.name}? This cannot be undone.`}
          onConfirm={() => { deleteStudent(deleting.id); setDeleting(null); }}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
