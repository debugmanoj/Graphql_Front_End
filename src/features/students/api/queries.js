import { gql } from '@apollo/client';

export const GET_STUDENTS = gql`
  query GetStudents {
    students {
      id
      name
      email
      age
      course
      department
      cgpa
    }
  }
`;

export const SEARCH_STUDENT = gql`
  query SearchStudent($name: String!) {
    searchStudent(name: $name) {
      id
      name
      email
      course
      department
      cgpa
    }
  }
`;

export const GET_STUDENTS_BY_DEPARTMENT = gql`
  query StudentsByDepartment($department: String!) {
    studentsByDepartment(department: $department) {
      id
      name
      email
      course
      department
      cgpa
    }
  }
`;

export const GET_TOP_STUDENTS = gql`
  query TopStudents($cgpa: Float!) {
    topStudents(cgpa: $cgpa) {
      id
      name
      email
      course
      department
      cgpa
    }
  }
`;
