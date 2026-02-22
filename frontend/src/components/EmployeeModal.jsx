import { useState, useEffect } from 'react';
import axios from 'axios';

function EmployeeModal({ employee, onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        position: '',
        department: '',
        salary: '',
        date_of_joining: ''
    });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (employee) {
            setFormData({
                first_name: employee.first_name,
                last_name: employee.last_name,
                email: employee.email,
                position: employee.position,
                department: employee.department,
                salary: employee.salary,
                date_of_joining: employee.date_of_joining
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        // Format data: ensure salary is number
        const payload = {
            ...formData,
            salary: Number(formData.salary)
        };

        try {
            if (employee) {
                await axios.put(`http://localhost:5000/api/employees/${employee.id}`, payload);
            } else {
                await axios.post('http://localhost:5000/api/employees', payload);
            }
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to save employee');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                {error && <div className="error-alert">{error}</div>}

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-row">
                        <div className="form-group half">
                            <label>First Name</label>
                            <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
                        </div>
                        <div className="form-group half">
                            <label>Last Name</label>
                            <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="form-group half">
                            <label>Position</label>
                            <input type="text" name="position" value={formData.position} onChange={handleChange} required />
                        </div>
                        <div className="form-group half">
                            <label>Department</label>
                            <input type="text" name="department" value={formData.department} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group half">
                            <label>Salary (\u0024)</label>
                            <input type="number" name="salary" value={formData.salary} onChange={handleChange} min="0" step="0.01" required />
                        </div>
                        <div className="form-group half">
                            <label>Date of Joining</label>
                            <input type="date" name="date_of_joining" value={formData.date_of_joining} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn btn-outline" disabled={isSubmitting}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EmployeeModal;
