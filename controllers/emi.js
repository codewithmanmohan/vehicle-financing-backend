// @desc    Calculate EMI
// @route   POST /api/emi/calculate
// @access  Public
export const calculateEMI = (req, res) => {
  try {
    const { principal, rate, tenure } = req.body;

    if (!principal || !rate || !tenure) {
      return res.status(400).json({ message: 'Please provide principal, rate, and tenure' });
    }

    const r = (rate / 12) / 100; // monthly interest rate
    const n = tenure; // tenure in months
    const p = principal;

    // Formula: EMI = P x R x (1+R)^N / ((1+R)^N - 1)
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmountPayable = emi * n;
    const totalInterest = totalAmountPayable - p;

    res.json({
      emi: Math.round(emi),
      totalPayable: Math.round(totalAmountPayable),
      totalInterest: Math.round(totalInterest),
      principal: Math.round(p)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error calculating EMI' });
  }
};

// @desc    Calculate Lease Rentals (Indian Market Standard)
// @route   POST /api/emi/lease-calculate
// @access  Public
export const calculateLease = (req, res) => {
  try {
    const { vehiclePrice, tenure, interestRate = 10.5 } = req.body;

    if (!vehiclePrice || !tenure) {
      return res.status(400).json({ message: 'Please provide vehicle price and tenure' });
    }

    // Residual Value mapping (Industry averages in India)
    const rvMapping = {
      12: 0.75,
      24: 0.60,
      36: 0.48,
      48: 0.38,
      60: 0.30,
      84: 0.20
    };

    const rvFactor = rvMapping[tenure] || 0.4;
    const residualValue = vehiclePrice * rvFactor;
    const depreciationBase = vehiclePrice - residualValue;
    
    // Monthly interest on average value
    const monthlyRate = (interestRate / 100) / 12;
    const interestComponent = (vehiclePrice + residualValue) / 2 * monthlyRate;
    const depreciationComponent = depreciationBase / tenure;
    
    const baseRental = depreciationComponent + interestComponent;
    
    // GST in India for cars is usually 28% + Cess (simplified here to 28%)
    const gstRate = 0.28;
    const totalMonthlyRental = baseRental * (1 + gstRate);

    res.json({
      monthlyRental: Math.round(totalMonthlyRental),
      baseRental: Math.round(baseRental),
      gst: Math.round(baseRental * gstRate),
      residualValue: Math.round(residualValue),
      totalLeaseCost: Math.round(totalMonthlyRental * tenure)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error calculating Lease' });
  }
};
