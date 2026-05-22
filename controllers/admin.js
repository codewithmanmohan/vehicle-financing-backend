import Application from '../models/Application.js';
import User from '../models/User.js';

// @desc    Get all applications
// @route   GET /api/admin/applications
// @access  Private/Admin
export const getAllApplications = async (req, res) => {
  const { status, startDate, endDate } = req.query;

  let query = {};
  if (status) query.status = status;
  
  if (startDate && endDate) {
    query.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  try {
    const applications = await Application.find(query)
      .populate('userId', 'name email phone')
      .populate('vehicleId', 'make model variant exShowroomPrice')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching all applications' });
  }
};

// @desc    Update application status
// @route   PATCH /api/admin/applications/:id/status
// @access  Private/Admin
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, message, rejectionReason } = req.body;
    const application = await Application.findById(req.params.id);

    if (application) {
      application.status = status;
      if (rejectionReason) application.rejectionReason = rejectionReason;
      
      application.statusTimeline.push({
        status,
        message: message || `Status updated to ${status}`,
        updatedBy: req.user._id,
        timestamp: Date.now()
      });

      const updatedApplication = await application.save();
      res.json(updatedApplication);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error updating application status' });
  }
};

// @desc    Get admin statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalApplications = await Application.countDocuments();
    const approvedCount = await Application.countDocuments({ status: 'approved' });
    const rejectedCount = await Application.countDocuments({ status: 'rejected' });
    const pendingCount = await Application.countDocuments({ status: { $in: ['submitted', 'under_review'] } });

    const approvedApplications = await Application.find({ status: 'approved' });
    const totalLoanValue = approvedApplications.reduce((acc, app) => acc + (app.loanAmount || 0), 0);

    // Get applications per month for chart (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const monthlyDataRaw = await Application.aggregate([
      {
        $match: { createdAt: { $gte: sixMonthsAgo } }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 },
          approved: { $sum: { $cond: [{ $eq: ["$status", "approved"] }, 1, 0] } },
          rejected: { $sum: { $cond: [{ $eq: ["$status", "rejected"] }, 1, 0] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyData = monthlyDataRaw.map(item => ({
      name: monthNames[item._id - 1],
      applications: item.count,
      approved: item.approved,
      rejected: item.rejected
    }));

    res.json({
      totalUsers,
      totalApplications,
      approvedCount,
      rejectedCount,
      pendingCount,
      totalLoanValue,
      monthlyData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error fetching stats' });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching users' });
  }
};
