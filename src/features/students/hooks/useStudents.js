import { useState, useEffect } from 'react';
import { useQuery, useLazyQuery } from '@apollo/client/react';
import { 
  GET_STUDENTS, 
  SEARCH_STUDENT, 
  GET_STUDENTS_BY_DEPARTMENT, 
  GET_TOP_STUDENTS 
} from '../api/queries';

export const useStudents = () => {
  const { data: defaultData, loading: defaultLoading, error: defaultError, refetch } = useQuery(GET_STUDENTS);
  
  const [searchStudent, { data: searchData, loading: searchLoading, error: searchError }] = useLazyQuery(SEARCH_STUDENT);
  const [getStudentsByDept, { data: deptData, loading: deptLoading, error: deptError }] = useLazyQuery(GET_STUDENTS_BY_DEPARTMENT);
  const [getTopStudents, { data: topData, loading: topLoading, error: topError }] = useLazyQuery(GET_TOP_STUDENTS);

  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'search', 'department', 'top'

  // Functions to trigger specific queries
  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      setActiveFilter('all');
      return;
    }
    setActiveFilter('search');
    searchStudent({ variables: { name: searchTerm } });
  };

  const handleFilterDepartment = (department) => {
    if (!department) {
      setActiveFilter('all');
      return;
    }
    setActiveFilter('department');
    getStudentsByDept({ variables: { department } });
  };

  const handleFilterTopStudents = (isTop) => {
    if (!isTop) {
      setActiveFilter('all');
      return;
    }
    setActiveFilter('top');
    // Note: The backend schema expects a Float for cgpa, but controller hardcodes $gt: 8
    getTopStudents({ variables: { cgpa: 8.0 } });
  };

  const resetFilters = () => setActiveFilter('all');

  // Determine which data to return based on active filter
  let currentData = [];
  let currentLoading = false;
  let currentError = null;

  switch (activeFilter) {
    case 'search':
      currentData = searchData?.searchStudent || [];
      currentLoading = searchLoading;
      currentError = searchError;
      break;
    case 'department':
      currentData = deptData?.studentsByDepartment || [];
      currentLoading = deptLoading;
      currentError = deptError;
      break;
    case 'top':
      currentData = topData?.topStudents || [];
      currentLoading = topLoading;
      currentError = topError;
      break;
    default:
      currentData = defaultData?.students || [];
      currentLoading = defaultLoading;
      currentError = defaultError;
      break;
  }

  return {
    students: currentData,
    isLoading: currentLoading,
    error: currentError,
    refetch,
    handleSearch,
    handleFilterDepartment,
    handleFilterTopStudents,
    resetFilters,
    activeFilter
  };
};
