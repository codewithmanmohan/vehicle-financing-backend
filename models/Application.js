import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
    required: true
  },
  applicationType: {
    type: String,
    enum: ['loan', 'lease'],
    required: true
  },
  loanAmount: Number,
  tenure: {
    type: Number, // in months
  },
  interestRate: Number,
  downPayment: Number,
  emiAmount: Number,
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'documents_required', 'approved', 'rejected', 'disbursed'],
    default: 'submitted'
  },
  statusTimeline: [{
    status: String,
    message: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  employmentDetails: {
    employmentType: String,
    companyName: String,
    yearsOfExperience: Number,
    monthlyIncome: Number
  },
  documents: [{
    docType: {
      type: String,
      enum: ['aadhaar', 'pan', 'salary_slip', 'bank_statement', 'rc_book']
    },
    url: String,
    verified: {
      type: Boolean,
      default: false
    }
  }],
  adminRemarks: String,
  rejectionReason: String,
  appliedAt: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update lastUpdated before saving
applicationSchema.pre('save', function() {
  this.lastUpdated = Date.now();
});

const Application = mongoose.model('Application', applicationSchema);

export default Application;
