import express from 'express';
import { z } from 'zod';
import { dbPromise } from '../database.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);

const employeeSchema = z.object({
    first_name: z.string().min(1, "First Name is required").max(50),
    last_name: z.string().min(1, "Last Name is required").max(50),
    email: z.string().email("Invalid email format"),
    position: z.string().min(1, "Position is required"),
    department: z.string().min(1, "Department is required"),
    salary: z.number().positive("Salary must be positive"),
    date_of_joining: z.string().min(1, "Date of Joining is required")
});

router.get('/', async (req, res) => {
    try {
        const db = await dbPromise;
        const employees = await db.all('SELECT * FROM employees ORDER BY id DESC');
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch employees' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = employeeSchema.parse(req.body);
        const db = await dbPromise;

        const result = await db.run(
            `INSERT INTO employees (first_name, last_name, email, position, department, salary, date_of_joining) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [data.first_name, data.last_name, data.email, data.position, data.department, data.salary, data.date_of_joining]
        );

        res.status(201).json({ message: 'Employee added successfully', id: result.lastID });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors[0].message });
        }
        // Handle unique constraint error
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Failed to create employee' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const data = employeeSchema.parse(req.body);
        const db = await dbPromise;

        const result = await db.run(
            `UPDATE employees SET first_name = ?, last_name = ?, email = ?, position = ?, department = ?, salary = ?, date_of_joining = ? WHERE id = ?`,
            [data.first_name, data.last_name, data.email, data.position, data.department, data.salary, data.date_of_joining, req.params.id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        res.json({ message: 'Employee updated successfully' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors[0].message });
        }
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Failed to update employee' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const db = await dbPromise;
        const result = await db.run('DELETE FROM employees WHERE id = ?', [req.params.id]);

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete employee' });
    }
});

export default router;
