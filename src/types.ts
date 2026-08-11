export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Student {
  id: string;
  name: string;
  gender: string;
  dob: string;
  yearOfAdmission: number;
  course: string;
  address: Address;
  phone: string;
  email: string;
}

export const COURSES = [
  'Computer Science',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
  'Economics',
];

export type StudentInput = Omit<Student, 'id'>;
