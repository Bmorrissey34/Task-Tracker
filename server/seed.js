require('dotenv').config();
const mongoose = require('mongoose');
const Task = require('./models/Task');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task-tracker';

const sampleTasks = [
  { title: 'Buy groceries', description: 'Milk, eggs, bread', status: 'todo' },
  { title: 'Finish report', description: 'Finish the monthly report', status: 'in-progress' },
  { title: 'Workout', description: '30 minutes cardio', status: 'done' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    const count = await Task.countDocuments();
    if (count > 0) {
      console.log(`Database already has ${count} task(s). Skipping seeding.`);
    } else {
      const created = await Task.insertMany(sampleTasks);
      console.log(`Inserted ${created.length} tasks.`);
    }
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
