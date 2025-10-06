import mongoose from 'mongoose'
import User from '../models/User.js'
import dotenv from 'dotenv'

dotenv.config()

const createNutritionists = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutri-vision')
    console.log('✅ Connected to MongoDB')

    // Check if nutritionists already exist
    const existingNutritionists = await User.find({ role: 'nutritionist' })
    if (existingNutritionists.length > 0) {
      console.log('🔍 Found existing nutritionists:', existingNutritionists.length)
      console.log('Updating existing nutritionists...')
      
      // Update existing nutritionists
      for (const nutritionist of existingNutritionists) {
        nutritionist.role = 'nutritionist'
        nutritionist.specialization = nutritionist.specialization || 'General Nutrition'
        nutritionist.experience = nutritionist.experience || 5
        nutritionist.location = nutritionist.location || 'Online'
        nutritionist.consultationFee = nutritionist.consultationFee || 500
        nutritionist.availability = nutritionist.availability || [
          {
            day: 'Monday',
            timeSlots: [{ start: '09:00', end: '17:00' }]
          },
          {
            day: 'Tuesday',
            timeSlots: [{ start: '09:00', end: '17:00' }]
          },
          {
            day: 'Wednesday',
            timeSlots: [{ start: '09:00', end: '17:00' }]
          },
          {
            day: 'Thursday',
            timeSlots: [{ start: '09:00', end: '17:00' }]
          },
          {
            day: 'Friday',
            timeSlots: [{ start: '09:00', end: '17:00' }]
          }
        ]
        await nutritionist.save()
        console.log(`✅ Updated nutritionist: ${nutritionist.name} (${nutritionist.email})`)
      }
    } else {
      console.log('📝 Creating new nutritionist accounts...')
      
      const nutritionists = [
        {
          name: 'Dr. Sarah Wilson',
          email: 'sarah.wilson@nutricare.com',
          password: 'nutritionist123',
          role: 'nutritionist',
          specialization: 'Weight Management & Sports Nutrition',
          experience: 8,
          location: 'Mumbai, India',
          consultationFee: 800,
          profile: {
            age: 35,
            gender: 'female'
          },
          availability: [
            {
              day: 'Monday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Tuesday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Wednesday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Thursday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Friday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            }
          ]
        },
        {
          name: 'Dr. Rajesh Kumar',
          email: 'rajesh.kumar@healthfirst.com',
          password: 'nutritionist123',
          role: 'nutritionist',
          specialization: 'Diabetes & Heart Health',
          experience: 12,
          location: 'Delhi, India',
          consultationFee: 1000,
          profile: {
            age: 42,
            gender: 'male'
          },
          availability: [
            {
              day: 'Monday',
              timeSlots: [
                { start: '10:00', end: '13:00' },
                { start: '15:00', end: '18:00' }
              ]
            },
            {
              day: 'Tuesday',
              timeSlots: [
                { start: '10:00', end: '13:00' },
                { start: '15:00', end: '18:00' }
              ]
            },
            {
              day: 'Wednesday',
              timeSlots: [
                { start: '10:00', end: '13:00' },
                { start: '15:00', end: '18:00' }
              ]
            },
            {
              day: 'Thursday',
              timeSlots: [
                { start: '10:00', end: '13:00' },
                { start: '15:00', end: '18:00' }
              ]
            },
            {
              day: 'Friday',
              timeSlots: [
                { start: '10:00', end: '13:00' },
                { start: '15:00', end: '18:00' }
              ]
            },
            {
              day: 'Saturday',
              timeSlots: [
                { start: '10:00', end: '14:00' }
              ]
            }
          ]
        },
        {
          name: 'Dr. Priya Sharma',
          email: 'priya.sharma@wellnessplus.com',
          password: 'nutritionist123',
          role: 'nutritionist',
          specialization: 'Child Nutrition & Maternal Health',
          experience: 6,
          location: 'Bangalore, India',
          consultationFee: 600,
          profile: {
            age: 31,
            gender: 'female'
          },
          availability: [
            {
              day: 'Tuesday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Wednesday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Thursday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Friday',
              timeSlots: [
                { start: '09:00', end: '12:00' },
                { start: '14:00', end: '17:00' }
              ]
            },
            {
              day: 'Saturday',
              timeSlots: [
                { start: '09:00', end: '13:00' }
              ]
            }
          ]
        }
      ]

      for (const nutritionistData of nutritionists) {
        const nutritionist = new User(nutritionistData)
        await nutritionist.save()
        console.log(`✅ Created nutritionist: ${nutritionist.name} (${nutritionist.email})`)
      }
    }

    console.log('\n🎉 Nutritionist accounts setup completed!')
    console.log('\n📋 Login Credentials:')
    console.log('1. Email: sarah.wilson@nutricare.com | Password: nutritionist123')
    console.log('2. Email: rajesh.kumar@healthfirst.com | Password: nutritionist123')
    console.log('3. Email: priya.sharma@wellnessplus.com | Password: nutritionist123')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error creating nutritionists:', error)
    process.exit(1)
  }
}

createNutritionists()