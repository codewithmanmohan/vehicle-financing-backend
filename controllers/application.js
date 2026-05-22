import Application from '../models/Application.js';
import Vehicle from '../models/Vehicle.js';

// @desc    Submit new financing/lease application
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req, res) => {
  try {
    const {
      vehicleId, applicationType, loanAmount, tenure, interestRate,
      downPayment, emiAmount, employmentDetails
    } = req.body;

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    const application = new Application({
      userId: req.user._id,
      vehicleId,
      applicationType,
      loanAmount,
      tenure,
      interestRate,
      downPayment,
      emiAmount,
      employmentDetails,
      statusTimeline: [{
        status: 'submitted',
        message: 'Application submitted successfully',
        timestamp: Date.now()
      }]
    });

    const createdApplication = await application.save();
    res.status(201).json(createdApplication);
  } catch (error) {
    console.error('Application Creation Error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: 'Validation Error', errors: messages });
    }
    res.status(500).json({ message: 'Server Error creating application', error: error.message });
  }
};

// @desc    Get logged in user's applications
// @route   GET /api/applications/my
// @access  Private
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .populate('vehicleId', 'make model variant images exShowroomPrice')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching applications' });
  }
};

// @desc    Get application by ID
// @route   GET /api/applications/:id
// @access  Private
export const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('vehicleId')
      .populate('userId', 'name email phone');

    if (application) {
      // Check if user is admin or the owner of the application
      if (req.user.role === 'admin' || application.userId._id.toString() === req.user._id.toString()) {
        res.json(application);
      } else {
        res.status(403).json({ message: 'Not authorized to view this application' });
      }
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching application' });
  }
};
