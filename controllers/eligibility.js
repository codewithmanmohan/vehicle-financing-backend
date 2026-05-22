import Vehicle from '../models/Vehicle.js';
import User from '../models/User.js';

// @desc    Check Vehicle Availability
// @route   GET /api/check/availability/:id
// @access  Public
export const checkAvailability = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    
    if (!vehicle) {
      return res.status(404).json({ available: false, message: 'Vehicle not found' });
    }

    if (!vehicle.isActive) {
      return res.status(200).json({ available: false, message: 'Vehicle is currently out of stock or inactive' });
    }

    res.json({ 
      available: true, 
      message: 'Vehicle is available for financing',
      onRoadPrice: vehicle.onRoadPrice,
      estimatedDelivery: '7-10 Days'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error checking availability' });
  }
};

// @desc    Check User Eligibility for a specific loan/lease
// @route   POST /api/check/eligibility
// @access  Private
export const checkEligibility = async (req, res) => {
  try {
    const { amount, tenure, monthlyIncome, employmentType } = req.body;
    
    // 1. Basic FOIR Check (Fixed Obligation to Income Ratio)
    // Industry standard: EMI should not exceed 50% of monthly income
    const r = (8.5 / 12) / 100;
    const n = tenure;
    const p = amount;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    const foir = (emi / monthlyIncome) * 100;
    
    let eligible = true;
    let reasons = [];
    let score = 750; // Base simulated credit score

    if (foir > 55) {
      eligible = false;
      reasons.push('EMI to Income ratio is too high (Max 55%)');
    }

    if (monthlyIncome < 20000) {
      eligible = false;
      reasons.push('Minimum monthly income required is ₹20,000');
    }

    if (employmentType === 'student' || employmentType === 'other') {
      score -= 100;
      reasons.push('Employment type requires additional collateral or a co-applicant');
    }

    // Simulate approval probability
    const probability = eligible ? Math.min(95, 100 - foir + (score/20)) : 0;

    res.json({
      eligible,
      score,
      foir: Math.round(foir),
      probability: Math.round(probability),
      reasons,
      maxEligibleAmount: Math.round(monthlyIncome * 0.5 * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)))),
      message: eligible ? 'You are highly eligible for this financing!' : 'Eligibility criteria not met'
    });

  } catch (error) {
    res.status(500).json({ message: 'Server Error checking eligibility' });
  }
};
