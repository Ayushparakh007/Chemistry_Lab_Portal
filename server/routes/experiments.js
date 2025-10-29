const express = require('express');
const multer = require('multer');
const path = require('path');
const { body, validationResult } = require('express-validator');
const Experiment = require('../models/Experiment');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// @route   POST /api/experiments
// @desc    Create a new experiment
// @access  Private (Students only)
router.post('/', auth, requireRole(['student']), upload.array('images', 5), [
  body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
  body('observations').trim().isLength({ min: 1 }).withMessage('Observations are required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, conditions, observations, chemicalStructures } = req.body;

    // Process uploaded images
    const images = req.files ? req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path
    })) : [];

    // Parse chemical structures if provided
    let parsedStructures = [];
    if (chemicalStructures) {
      try {
        parsedStructures = JSON.parse(chemicalStructures);
      } catch (error) {
        return res.status(400).json({ message: 'Invalid chemical structures format' });
      }
    }

    const experiment = new Experiment({
      title,
      student: req.user._id,
      conditions: conditions ? JSON.parse(conditions) : {},
      observations,
      images,
      chemicalStructures: parsedStructures
    });

    await experiment.save();
    await experiment.populate('student', 'name email studentId department');

    res.status(201).json(experiment);
  } catch (error) {
    console.error('Create experiment error:', error);
    res.status(500).json({ message: 'Server error creating experiment' });
  }
});

// @route   GET /api/experiments
// @desc    Get experiments (all for teachers, own for students)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    
    // Students can only see their own experiments
    if (req.user.role === 'student') {
      query.student = req.user._id;
    }

    const experiments = await Experiment.find(query)
      .populate('student', 'name email studentId department')
      .populate('feedback.gradedBy', 'name email')
      .sort({ submissionDate: -1 });

    res.json(experiments);
  } catch (error) {
    console.error('Get experiments error:', error);
    res.status(500).json({ message: 'Server error fetching experiments' });
  }
});

// @route   GET /api/experiments/:id
// @desc    Get single experiment
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const experiment = await Experiment.findById(req.params.id)
      .populate('student', 'name email studentId department')
      .populate('feedback.gradedBy', 'name email');

    if (!experiment) {
      return res.status(404).json({ message: 'Experiment not found' });
    }

    // Students can only access their own experiments
    if (req.user.role === 'student' && experiment.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(experiment);
  } catch (error) {
    console.error('Get experiment error:', error);
    res.status(500).json({ message: 'Server error fetching experiment' });
  }
});

// @route   PUT /api/experiments/:id/feedback
// @desc    Add feedback to experiment (teachers only)
// @access  Private (Teachers only)
router.put('/:id/feedback', auth, requireRole(['teacher']), [
  body('comments').trim().isLength({ min: 1 }).withMessage('Comments are required'),
  body('marks').isNumeric().isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { comments, marks } = req.body;

    const experiment = await Experiment.findById(req.params.id);
    if (!experiment) {
      return res.status(404).json({ message: 'Experiment not found' });
    }

    experiment.feedback = {
      comments,
      marks: parseFloat(marks),
      gradedBy: req.user._id,
      gradedAt: new Date()
    };
    experiment.status = 'graded';

    await experiment.save();
    await experiment.populate('student', 'name email studentId department');
    await experiment.populate('feedback.gradedBy', 'name email');

    res.json(experiment);
  } catch (error) {
    console.error('Add feedback error:', error);
    res.status(500).json({ message: 'Server error adding feedback' });
  }
});

// @route   PUT /api/experiments/:id/status
// @desc    Update experiment status (teachers only)
// @access  Private (Teachers only)
router.put('/:id/status', auth, requireRole(['teacher']), [
  body('status').isIn(['submitted', 'reviewed', 'graded']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status } = req.body;

    const experiment = await Experiment.findById(req.params.id);
    if (!experiment) {
      return res.status(404).json({ message: 'Experiment not found' });
    }

    experiment.status = status;
    await experiment.save();

    res.json(experiment);
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error updating status' });
  }
});

module.exports = router;
