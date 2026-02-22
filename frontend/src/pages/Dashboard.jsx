import { useState, useEffect } from 'react';
import axios from 'axios';
import { Pencil, Trash2 } from 'lucide-react';
import EmployeeModal from '../components/EmployeeModal';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
    const { user, logout } = useAuth();
    const [employees, setEmployees] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchEmployees = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/employees');
            setEmployees(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching employees', err);
            setError('Failed to load employees. Please try again.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleEdit = (employee) => {
        setCurrentEmployee(employee);
        setIsModalOpen(true);
    };

    const handleCreate = () => {
        setCurrentEmployee(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await axios.delete(`http://localhost:5000/api/employees/${id}`);
                fetchEmployees();
            } catch (err) {
                console.error('Error deleting employee', err);
                alert('Failed to delete employee.');
            }
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentEmployee(null);
    };

    return (
        <div className="dashboard-layout">
            <nav className="navbar glass-panel">
                <div className="navbar-brand">
                    <h1>Employee Manager</h1>
                </div>
                <div className="navbar-user">
                    <span className="user-greeting">Welcome, Administrator {user?.username}</span>
                    <button onClick={logout} className="btn btn-outline">Logout</button>
                </div>
            </nav>

            <main className="dashboard-content">
                <div className="content-header">
                    <h2>Employee Directory</h2>
                    <button onClick={handleCreate} className="btn btn-primary">Add New Employee</button>
                </div>

                {error && <div className="error-alert">{error}</div>}

                <div className="table-container glass-panel">
                    {loading ? (
                        <p className="loading-text">Loading employees...</p>
                    ) : employees.length === 0 ? (
                        <div className="empty-state">
                            <p>No employees found. Add your first employee to get started.</p>
                        </div>
                    ) : (
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Salary ($)</th>
                                    <th>Date of Joining</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map(emp => (
                                    <tr key={emp.id} className="table-row">
                                        <td className="font-semibold">{emp.first_name} {emp.last_name}</td>
                                        <td>{emp.email}</td>
                                        <td>{emp.position}</td>
                                        <td><span className="badge">{emp.department}</span></td>
                                        <td>{emp.salary.toLocaleString()}</td>
                                        <td>{new Date(emp.date_of_joining).toLocaleDateString()}</td>
                                        <td className="actions-cell">
                                            <button onClick={() => handleEdit(emp)} className="icon-btn edit-btn" title="Edit">
                                                <Pencil size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(emp.id)} className="icon-btn delete-btn" title="Delete">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>

            {isModalOpen && (
                <EmployeeModal
                    employee={currentEmployee}
                    onClose={closeModal}
                    onSuccess={fetchEmployees}
                />
            )}
        </div>
    );
}

export default Dashboard;
