import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Users as UsersIcon, GraduationCap, Trophy, BookOpen, Pencil, Trash2 } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { GET_STUDENTS } from '../api/queries';
import { CREATE_STUDENT, UPDATE_STUDENT, DELETE_STUDENT } from '../api/mutations';
import { useStudents } from '../hooks/useStudents';
import { Card } from '../../../components/Card';
import { Table } from '../../../components/Table';
import { Button } from '../../../components/Button';
import { Loader } from '../../../components/Loader';
import { EmptyState } from '../../../components/EmptyState';
import { Modal } from '../../../components/Modal';
import { StudentForm } from '../components/StudentForm';
import { Dialog } from '../../../components/Dialog';
import { useToast } from '../../../components/ToastContext';

const StudentsPage = () => {
  const { 
    students, 
    isLoading: isFetchingStudents, 
    error,
    handleSearch,
    handleFilterDepartment,
    handleFilterTopStudents
  } = useStudents();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [isTopStudentsFilter, setIsTopStudentsFilter] = useState(false);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingStudentId, setDeletingStudentId] = useState(null);
  const { addToast } = useToast();

  const [createStudent, { loading: isCreating }] = useMutation(CREATE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
    onCompleted: (data) => {
      if (data.createStudent.__typename === 'Student') {
        addToast('Student created successfully', 'success');
        setIsAddModalOpen(false);
      } else {
        addToast(data.createStudent.message || 'An error occurred', 'error');
      }
    },
    onError: (err) => addToast(err.message, 'error')
  });

  const [updateStudent, { loading: isUpdating }] = useMutation(UPDATE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
    onCompleted: (data) => {
      if (data.updateStudent.__typename === 'Student') {
        addToast('Student updated successfully', 'success');
        setEditingStudent(null);
      } else {
        addToast(data.updateStudent.message || 'An error occurred', 'error');
      }
    },
    onError: (err) => addToast(err.message, 'error')
  });

  const [deleteStudent, { loading: isDeleting }] = useMutation(DELETE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
    onCompleted: (data) => {
      if (data.DeleteStudent.__typename === 'Student') {
        addToast('Student deleted successfully', 'success');
        setDeletingStudentId(null);
      } else {
        addToast(data.DeleteStudent.message || 'An error occurred', 'error');
      }
    },
    onError: (err) => addToast(err.message, 'error')
  });

  const handleCreateSubmit = (inputData) => {
    createStudent({ variables: { input: inputData } });
  };

  const handleUpdateSubmit = (inputData) => {
    updateStudent({ variables: { id: editingStudent.id, input: inputData } });
  };

  const handleDeleteConfirm = () => {
    deleteStudent({ variables: { id: deletingStudentId } });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, handleSearch]);

  const onDepartmentChange = (e) => {
    const val = e.target.value;
    setDepartmentFilter(val);
    handleFilterDepartment(val);
    if(val) {
      setSearchTerm('');
      setIsTopStudentsFilter(false);
    }
  };

  const onTopStudentsChange = () => {
    const nextVal = !isTopStudentsFilter;
    setIsTopStudentsFilter(nextVal);
    handleFilterTopStudents(nextVal);
    if(nextVal) {
      setSearchTerm('');
      setDepartmentFilter('');
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('');
    setIsTopStudentsFilter(false);
    handleSearch('');
  };

  // Calculate stats locally from the fetched students list
  const totalStudents = students.length;
  const uniqueDepartments = new Set(students.map(s => s.department)).size;
  const avgCgpa = totalStudents > 0 ? (students.reduce((acc, curr) => acc + curr.cgpa, 0) / totalStudents).toFixed(2) : 0;
  const topStudentsCount = students.filter(s => s.cgpa > 8).length;

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email', render: (row) => <span className="text-muted">{row.email}</span> },
    { 
      header: 'Course', 
      accessor: 'course',
      render: (row) => <span className="badge badge-primary">{row.course}</span>
    },
    { 
      header: 'Department', 
      accessor: 'department',
      render: (row) => <span className="badge">{row.department}</span>
    },
    { 
      header: 'CGPA', 
      accessor: 'cgpa',
      render: (row) => (
        <span className={`badge ${row.cgpa >= 8 ? 'badge-success' : ''}`}>
          {row.cgpa}
        </span>
      )
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex gap-1 items-center justify-end">
          <button 
            className="btn-icon" 
            onClick={() => setEditingStudent(row)}
            title="Edit Student"
          >
            <Pencil size={16} />
          </button>
          <button 
            className="btn-icon btn-icon-danger" 
            onClick={() => setDeletingStudentId(row.id)}
            title="Delete Student"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  if (error) {
    return (
      <EmptyState 
        icon={UsersIcon}
        title="Error loading students" 
        description={error.message}
      />
    );
  }

  return (
    <div className="page-content">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Students Management</h1>
          <p className="page-description">Overview, analytics and management of all enrolled students.</p>
        </div>
        <Button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} /> Add Student
        </Button>
      </div>

      {/* Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card stats-card">
          <div className="stats-card-content">
            <span className="stats-card-label">Total Students</span>
            <span className="stats-card-value">{totalStudents}</span>
          </div>
          <div className="stats-card-icon bg-primary-light text-primary">
            <UsersIcon size={24} />
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="stats-card-content">
            <span className="stats-card-label">Departments</span>
            <span className="stats-card-value">{uniqueDepartments}</span>
          </div>
          <div className="stats-card-icon bg-success-light text-success">
            <BookOpen size={24} />
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="stats-card-content">
            <span className="stats-card-label">Average CGPA</span>
            <span className="stats-card-value">{avgCgpa}</span>
          </div>
          <div className="stats-card-icon bg-warning-light text-warning">
            <GraduationCap size={24} />
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="stats-card-content">
            <span className="stats-card-label">Top Students</span>
            <span className="stats-card-value">{topStudentsCount}</span>
          </div>
          <div className="stats-card-icon bg-primary-light text-primary">
            <Trophy size={24} />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="mb-6">
        <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by student name..." 
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-muted" />
              <select 
                className="input-field py-1.5 min-w-[160px]" 
                value={departmentFilter}
                onChange={onDepartmentChange}
              >
                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="Science">Science</option>
                <option value="Arts">Arts</option>
                <option value="Business">Business</option>
              </select>
            </div>
            
            <label className="toggle-label">
              <input 
                type="checkbox" 
                className="toggle-checkbox"
                checked={isTopStudentsFilter}
                onChange={onTopStudentsChange}
              />
              Top Students (CGPA &gt; 8)
            </label>

            {(searchTerm || departmentFilter || isTopStudentsFilter) && (
              <button className="text-sm text-primary font-medium ml-2" onClick={clearFilters}>
                Clear All
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Main Table */}
      <Card>
        <div className="table-container">
          {isFetchingStudents || isCreating || isUpdating || isDeleting ? (
            <div className="flex justify-center p-12">
              <Loader />
            </div>
          ) : (
            <Table 
              columns={columns} 
              data={students} 
              keyExtractor={(row) => row.id}
              emptyMessage={
                <EmptyState 
                  icon={UsersIcon}
                  title="No students found"
                  description="Adjust your filters or add a new student to the system."
                  action={
                    <Button className="mt-4 btn-primary" onClick={() => setIsAddModalOpen(true)}>
                      <Plus size={18} />
                      Add Student
                    </Button>
                  }
                />
              }
            />
          )}
        </div>
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => !isCreating && setIsAddModalOpen(false)}
        title="Add New Student"
      >
        {isAddModalOpen && (
          <StudentForm 
            key="add-form"
            onSubmit={handleCreateSubmit} 
            onCancel={() => setIsAddModalOpen(false)}
            isLoading={isCreating}
          />
        )}
      </Modal>

      <Modal
        isOpen={!!editingStudent}
        onClose={() => !isUpdating && setEditingStudent(null)}
        title="Edit Student"
      >
        {editingStudent && (
          <StudentForm 
            key={`edit-form-${editingStudent.id}`}
            initialData={editingStudent}
            onSubmit={handleUpdateSubmit} 
            onCancel={() => setEditingStudent(null)}
            isLoading={isUpdating}
          />
        )}
      </Modal>

      <Dialog
        isOpen={!!deletingStudentId}
        onClose={() => !isDeleting && setDeletingStudentId(null)}
        title="Delete Student"
        description="Are you sure you want to delete this student? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDeleteConfirm}
        isDestructive={true}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default StudentsPage;
