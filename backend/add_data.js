require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const User = require('./models/User');
const Experience = require('./models/Experience');
const Feedback = require('./models/Feedback');

const run = async () => {
  await connectDB();
  const student = await User.findOne({ email: 'student@kits.edu' });

  if (student) {
    await Experience.create({
      author: student._id,
      authorName: student.name,
      company: 'TCS',
      branch: 'CSE/IT',
      role: 'System Engineer',
      year: 2026,
      rounds: [
        { roundName: 'Aptitude Test', description: 'Basic quant, logical, and English questions.' },
        { roundName: 'Technical Interview', description: 'Asked questions on core OOP, DSA, and databases.' },
        { roundName: 'HR Round', description: 'Basic behavioral questions about career goals and relocations.' }
      ],
      verdict: 'Selected',
      tips: 'Practice coding daily and be strong with your fundamentals. Be confident in HR rounds.',
      isApproved: true,
    });
    console.log('Experience added.');

    await Feedback.create({
      author: student._id,
      authorName: student.name,
      type: 'platform',
      rating: 5,
      message: 'This platform is totally amazing! The mock tests and coding sandboxes are seamless and very helpful for campus preparation.',
      status: 'resolved',
    });
    console.log('Feedback added.');
  } else {
    console.log('Student not found. Please seed the database first.');
  }

  process.exit();
};

run();
