import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  variant: String,
  year: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    enum: ['hatchback', 'sedan', 'suv', 'muv', 'luxury', 'ev', 'bike', 'commercial'],
    required: true
  },
  fuelType: {
    type: String,
    enum: ['petrol', 'diesel', 'cng', 'electric', 'hybrid'],
    required: true
  },
  transmission: {
    type: String,
    enum: ['manual', 'automatic', 'amt', 'dct'],
    required: true
  },
  exShowroomPrice: {
    type: Number,
    required: true
  },
  onRoadPrice: {
    type: Number,
    required: true
  },
  images: [{
    url: String,
    publicId: String
  }],
  description: String,
  features: [String],
  engineCC: Number,
  mileageKmpl: Number,
  seatingCapacity: Number,
  colorOptions: [String],
  isAvailableForLease: {
    type: Boolean,
    default: false
  },
  leaseMonthlyRent: Number,
  minLoanAmount: Number,
  maxLoanAmount: Number,
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

export default Vehicle;
