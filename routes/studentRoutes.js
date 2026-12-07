const express = require('express');
const router = express.Router();

const Student = require('../models/Student');
const { body, validationResult } = require('express-validator');
const protect = require('../middleware/authMiddleware');
// Validation middleware
const validateStudent = [
    body('name').notEmpty().withMessage('Name is required'),
    body('rollNumber').notEmpty().withMessage('Roll number is required'),
    body('email').isEmail().withMessage('Enter a valid email')
];

// 1. GET ALL STUDENTS - Pagination, Search and Sorting
router.get('/', async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
        const skip = (page - 1) * limit;

        const search = req.query.search || '';
        const sort = req.query.sort || 'name';

        const allowedSortFields = ['name', 'rollNumber', 'email', 'enrolledAt'];

        if (!allowedSortFields.includes(sort)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid sort field'
            });
        }

        const query = search
            ? {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { rollNumber: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } }
                ]
            }
            : {};

        const sortOrder = req.query.order === 'desc' ? -1 : 1;

        const students = await Student.find(query)
            .sort({ [sort]: sortOrder })
            .skip(skip)
            .limit(limit);

        const totalStudents = await Student.countDocuments(query);

        res.status(200).json({
            success: true,
            page,
            limit,
            totalStudents,
            totalPages: Math.ceil(totalStudents / limit),
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2. GET STUDENT BY ID
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid student ID'
        });
    }
});

// 3. CREATE STUDENT
router.post('/', protect, validateStudent, async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Student created successfully',
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// 4. UPDATE COMPLETE STUDENT
router.put('/:id', protect, async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                overwrite: true
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// 5. PARTIAL UPDATE STUDENT
router.patch('/:id', protect, async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student partially updated',
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// 6. DELETE STUDENT
router.delete('/:id', protect, async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(204).send();

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid student ID'
        });
    }
});

module.exports = router;