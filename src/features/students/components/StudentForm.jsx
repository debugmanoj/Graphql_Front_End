import { useState, useEffect } from 'react';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';

const INITIAL_STATE = {
  name: '',
  email: '',
  age: '',
  course: '',
  department: '',
  year: '1st',
  cgpa: ''
};

export const StudentForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        age: initialData.age ? String(initialData.age) : '',
        course: initialData.course || '',
        department: initialData.department || '',
        year: initialData.Year || initialData.year || '1st',
        cgpa: initialData.cgpa ? String(initialData.cgpa) : ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.age) newErrors.age = 'Age is required';
    if (!formData.course) newErrors.course = 'Course is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.cgpa) newErrors.cgpa = 'CGPA is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        name: formData.name,
        email: formData.email,
        age: parseInt(formData.age, 10),
        course: formData.course,
        department: formData.department,
        year: formData.year,
        cgpa: parseFloat(formData.cgpa)
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="form-grid cols-2">
        <div className="col-span-2">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="John Doe"
          />
        </div>
        
        <Input
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="john@example.com"
        />
        
        <Input
          label="Age"
          name="age"
          type="number"
          min="16"
          value={formData.age}
          onChange={handleChange}
          error={errors.age}
          placeholder="20"
        />
        
        <Input
          label="Course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          error={errors.course}
          placeholder="Computer Science"
        />
        
        <Input
          label="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          error={errors.department}
          placeholder="Engineering"
        />
        
        <div className="input-group">
          <label className="input-label">Year</label>
          <select
            name="year"
            className="input-field"
            value={formData.year}
            onChange={handleChange}
          >
            <option value="1st">1st Year</option>
            <option value="2nd">2nd Year</option>
            <option value="3rd">3rd Year</option>
            <option value="4th">4th Year</option>
          </select>
        </div>
        
        <Input
          label="CGPA"
          name="cgpa"
          type="number"
          step="0.01"
          min="0"
          max="10"
          value={formData.cgpa}
          onChange={handleChange}
          error={errors.cgpa}
          placeholder="8.5"
        />
      </div>
      
      <div className="flex justify-end gap-3 mt-2 pt-4 border-t border-border-light">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? 'Processing...' : (initialData ? 'Update Student' : 'Create Student')}
        </Button>
      </div>
    </form>
  );
};
