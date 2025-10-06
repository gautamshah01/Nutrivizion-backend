import mongoose from 'mongoose';
import Nutritionist from '../models/Nutritionist.js';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutri-vision');
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const updateAllNutritionistFees = async () => {
  try {
    console.log('Starting to update all nutritionist consultation fees to ₹1000...');
    
    // Update all nutritionists to have consultation fee of 1000
    const result = await Nutritionist.updateMany(
      {}, // Empty filter to match all documents
      {
        $set: {
          consultationRate: 1000,
          'professional.consultationFee': 1000
        }
      }
    );

    console.log(`Successfully updated ${result.modifiedCount} nutritionists`);
    console.log('All nutritionists now have consultation fee of ₹1000');

    // Verify the update
    const nutritionists = await Nutritionist.find({}, 'name consultationRate professional.consultationFee');
    console.log('\nVerification - Updated nutritionists:');
    nutritionists.forEach(nutritionist => {
      console.log(`- ${nutritionist.name}: ₹${nutritionist.consultationRate || nutritionist.professional?.consultationFee}`);
    });

  } catch (error) {
    console.error('Error updating nutritionist fees:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDatabase connection closed');
  }
};

// Run the update
connectDB().then(() => {
  updateAllNutritionistFees();
});