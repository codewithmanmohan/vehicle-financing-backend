import Vehicle from '../models/Vehicle.js';
import cloudinary from '../config/cloudinary.js';

// @desc    Get all vehicles (with filters)
// @route   GET /api/vehicles
// @access  Public
export const getVehicles = async (req, res) => {
  const { category, fuelType, minPrice, maxPrice, search } = req.query;

  let query = { isActive: true };

  if (category) query.category = category;
  if (fuelType) query.fuelType = fuelType;
  if (minPrice || maxPrice) {
    query.exShowroomPrice = {};
    if (minPrice) query.exShowroomPrice.$gte = Number(minPrice);
    if (maxPrice) query.exShowroomPrice.$lte = Number(maxPrice);
  }
  if (search) {
    query.$or = [
      { make: { $regex: search, $options: 'i' } },
      { model: { $regex: search, $options: 'i' } }
    ];
  }

  try {
    const vehicles = await Vehicle.find(query).sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get single vehicle
// @route   GET /api/vehicles/:id
// @access  Public
export const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
export const createVehicle = async (req, res) => {
  try {
    const {
      make, model, variant, year, category, fuelType, transmission,
      exShowroomPrice, onRoadPrice, description, features, engineCC,
      mileageKmpl, seatingCapacity, colorOptions, isAvailableForLease,
      leaseMonthlyRent, minLoanAmount, maxLoanAmount
    } = req.body;

    let images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'vehiclefinance/vehicles' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          stream.end(file.buffer);
        });

        images.push({
          url: result.secure_url,
          publicId: result.public_id
        });
      }
    }

    const vehicle = new Vehicle({
      make, model, variant, year, category, fuelType, transmission,
      exShowroomPrice, onRoadPrice, description, 
      features: features ? JSON.parse(features) : [], 
      engineCC: Number(engineCC) || undefined, 
      mileageKmpl: Number(mileageKmpl) || undefined, 
      seatingCapacity: Number(seatingCapacity) || undefined, 
      colorOptions: colorOptions ? JSON.parse(colorOptions) : [], 
      isAvailableForLease: isAvailableForLease === 'true' || isAvailableForLease === true, 
      leaseMonthlyRent: Number(leaseMonthlyRent) || undefined, 
      minLoanAmount: Number(minLoanAmount) || undefined, 
      maxLoanAmount: Number(maxLoanAmount) || undefined,
      images,
      createdBy: req.user._id
    });

    const createdVehicle = await vehicle.save();
    res.status(201).json(createdVehicle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error creating vehicle' });
  }
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
export const updateVehicle = async (req, res) => {
  try {
    const updates = req.body;
    if (updates.features && typeof updates.features === 'string') updates.features = JSON.parse(updates.features);
    if (updates.colorOptions && typeof updates.colorOptions === 'string') updates.colorOptions = JSON.parse(updates.colorOptions);

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    console.error('Update Error:', error);
    res.status(500).json({ message: 'Server Error updating vehicle' });
  }
};

// @desc    Delete a vehicle (Hard Delete)
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin
export const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if (vehicle) {
      // Optional: Delete images from Cloudinary if needed
      console.log(`Vehicle ${vehicle.model} permanently deleted from database`);
      res.json({ message: 'Vehicle permanently deleted from database', vehicle });
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    console.error('Delete Error:', error);
    res.status(500).json({ message: 'Server Error deleting vehicle' });
  }
};
