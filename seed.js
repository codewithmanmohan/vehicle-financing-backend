import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Vehicle from './models/Vehicle.js';
import Application from './models/Application.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Application.deleteMany();

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@driveease.in',
      phone: '9876543210',
      password: 'Admin@123',
      role: 'admin',
      employmentType: 'salaried',
      monthlyIncome: 100000,
    });

    const user1 = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      phone: '9876543211',
      password: 'Password@123',
      role: 'user',
      employmentType: 'salaried',
      monthlyIncome: 60000,
      address: { city: 'Mumbai' }
    });

    const user2 = await User.create({
      name: 'Priya Patel',
      email: 'priya@example.com',
      phone: '9876543212',
      password: 'Password@123',
      role: 'user',
      employmentType: 'business',
      monthlyIncome: 120000,
      address: { city: 'Ahmedabad' }
    });

    const createdUsers = [adminUser, user1, user2];

    const adminUserId = createdUsers[0]._id;

    const createdVehicles = await Vehicle.insertMany([
      {
        make: 'Maruti Suzuki',
        model: 'Brezza',
        variant: 'ZXI+',
        year: 2024,
        category: 'suv',
        isAvailableForLease: true,
        fuelType: 'petrol',
        transmission: 'automatic',
        exShowroomPrice: 1150000,
        onRoadPrice: 1320000,
        images: [{ url: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format&fit=crop', publicId: 'demo1' }],
        description: 'Compact SUV with premium features and high fuel efficiency.',
        features: ['Sunroof', '360 Camera', 'Heads Up Display'],
        engineCC: 1462,
        mileageKmpl: 19.8,
        seatingCapacity: 5,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Tata',
        model: 'Nexon EV',
        variant: 'Empowered',
        year: 2024,
        category: 'ev',
        isAvailableForLease: true,
        fuelType: 'electric',
        transmission: 'automatic',
        exShowroomPrice: 1500000,
        onRoadPrice: 1580000,
        images: [{ url: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&auto=format&fit=crop', publicId: 'demo2' }],
        description: 'India\'s best selling Electric SUV with great range.',
        features: ['10.25 inch display', 'Ventilated seats', 'V2L Technology'],
        engineCC: 0,
        mileageKmpl: 0,
        seatingCapacity: 5,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Hyundai',
        model: 'Creta',
        variant: 'SX(O)',
        year: 2024,
        category: 'suv',
        isAvailableForLease: true,
        fuelType: 'diesel',
        transmission: 'automatic',
        exShowroomPrice: 1999000,
        onRoadPrice: 2350000,
        images: [{ url: 'https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Creta/Highlights/knightking/cretakingdeadside.jpg', publicId: 'demo3' }],
        description: 'Ultimate SUV with panoramic sunroof and ADAS level 2.',
        features: ['ADAS L2', 'Panoramic Sunroof', 'Bose Audio'],
        engineCC: 1493,
        mileageKmpl: 19.1,
        seatingCapacity: 5,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'BMW',
        model: '3 Series',
        variant: 'M340i',
        year: 2024,
        category: 'luxury',
        isAvailableForLease: true,
        fuelType: 'petrol',
        transmission: 'automatic',
        exShowroomPrice: 7290000,
        onRoadPrice: 8500000,
        images: [{ url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop', publicId: 'demo4' }],
        description: 'Ultimate driving machine with unmatched performance.',
        features: ['xDrive', 'Laserlight', 'Harman Kardon'],
        engineCC: 2998,
        mileageKmpl: 13.0,
        seatingCapacity: 5,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Hyundai',
        model: 'Verna',
        variant: 'Turbo DCT',
        year: 2024,
        category: 'sedan',
        isAvailableForLease: true,
        fuelType: 'petrol',
        transmission: 'automatic',
        exShowroomPrice: 1730000,
        onRoadPrice: 2050000,
        images: [{ url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop', publicId: 'demo5' }],
        description: 'Futuristic sedan with segment leading performance.',
        features: ['Heated Seats', 'ADAS', 'Ambient Lighting'],
        engineCC: 1482,
        mileageKmpl: 18.6,
        seatingCapacity: 5,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Royal Enfield',
        model: 'Himalayan 450',
        variant: 'Hanle Black',
        year: 2024,
        category: 'bike',
        isAvailableForLease: false,
        fuelType: 'petrol',
        transmission: 'manual',
        exShowroomPrice: 285000,
        onRoadPrice: 340000,
        images: [{ url: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?w=800&auto=format&fit=crop', publicId: 'demo6' }],
        description: 'Built for the mountains, perfected for the highway.',
        features: ['Ride by Wire', 'Tripper Dash', 'Switchable ABS'],
        engineCC: 452,
        mileageKmpl: 30.0,
        seatingCapacity: 2,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Tata',
        model: 'Ace Gold',
        variant: 'Petrol',
        year: 2024,
        category: 'commercial',
        isAvailableForLease: true,
        fuelType: 'petrol',
        transmission: 'manual',
        exShowroomPrice: 450000,
        onRoadPrice: 510000,
        images: [{ url: 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=800&auto=format&fit=crop', publicId: 'demo7' }],
        description: 'India\'s most trusted small commercial vehicle.',
        features: ['Eco Mode', 'Gear Shift Advisor', 'High Payload'],
        engineCC: 694,
        mileageKmpl: 21.0,
        seatingCapacity: 2,
        isActive: true,
        createdBy: adminUserId
      },
      {
        make: 'Mahindra',
        model: 'Thar',
        variant: 'LX 4WD',
        year: 2024,
        category: 'suv',
        isAvailableForLease: true,
        fuelType: 'diesel',
        transmission: 'automatic',
        exShowroomPrice: 1650000,
        onRoadPrice: 1980000,
        images: [{ url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop', publicId: 'demo8' }],
        description: 'Explore the impossible with the iconic off-roader.',
        features: ['4WD', 'Touchscreen', 'Roll Cage'],
        engineCC: 2184,
        mileageKmpl: 15.0,
        seatingCapacity: 4,
        isActive: true,
        createdBy: adminUserId
      }
    ]);

    await Application.insertMany([
      {
        userId: createdUsers[1]._id,
        vehicleId: createdVehicles[0]._id,
        applicationType: 'loan',
        loanAmount: 1000000,
        tenure: 60,
        interestRate: 8.5,
        downPayment: 320000,
        emiAmount: 20517,
        status: 'under_review',
        employmentDetails: {
          employmentType: 'salaried',
          companyName: 'TCS',
          monthlyIncome: 60000
        },
        statusTimeline: [
          { status: 'submitted', message: 'Application submitted', timestamp: new Date(Date.now() - 86400000 * 2) },
          { status: 'under_review', message: 'Documents are being verified', timestamp: new Date(Date.now() - 86400000) }
        ]
      },
      {
        userId: createdUsers[2]._id,
        vehicleId: createdVehicles[1]._id,
        applicationType: 'loan',
        loanAmount: 1200000,
        tenure: 48,
        interestRate: 7.9,
        downPayment: 380000,
        emiAmount: 29235,
        status: 'approved',
        employmentDetails: {
          employmentType: 'business',
          companyName: 'Patel Enterprises',
          monthlyIncome: 120000
        },
        statusTimeline: [
          { status: 'submitted', message: 'Application submitted', timestamp: new Date(Date.now() - 86400000 * 5) },
          { status: 'approved', message: 'Loan sanctioned', timestamp: new Date(Date.now() - 86400000 * 1) }
        ]
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

seedData();
