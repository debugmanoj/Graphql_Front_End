import { gql } from '@apollo/client';

export const CREATE_STUDENT = gql`
  mutation CreateStudent($input: CreateStudentInput!) {
    createStudent(input: $input) {
      __typename
      ... on Student {
        id
        name
        email
        age
        course
        department
        cgpa
      }
      ... on ValidationError {
        code
        message
        severity
      }
      ... on BadRequestError {
        code
        message
        severity
      }
      ... on NotFoundError {
        code
        message
        severity
      }
      ... on InternalServerError {
        code
        message
        severity
      }
    }
  }
`;

export const UPDATE_STUDENT = gql`
  mutation UpdateStudent($id: ID!, $input: UpdateStudentInput!) {
    updateStudent(id: $id, input: $input) {
      __typename
      ... on Student {
        id
        name
        email
        age
        course
        department
        cgpa
      }
      ... on ValidationError {
        code
        message
        severity
      }
      ... on BadRequestError {
        code
        message
        severity
      }
      ... on NotFoundError {
        code
        message
        severity
      }
      ... on InternalServerError {
        code
        message
        severity
      }
    }
  }
`;

export const DELETE_STUDENT = gql`
  mutation DeleteStudent($id: ID!) {
    DeleteStudent(id: $id) {
      __typename
      ... on Student {
        id
      }
      ... on ValidationError {
        code
        message
        severity
      }
      ... on BadRequestError {
        code
        message
        severity
      }
      ... on NotFoundError {
        code
        message
        severity
      }
      ... on InternalServerError {
        code
        message
        severity
      }
    }
  }
`;
