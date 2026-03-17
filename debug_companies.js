const mongoose = require('mongoose');
const MCQ = require('./backend/models/MCQ');
const CodingProblem = require('./backend/models/CodingProblem');
require('dotenv').config({ path: './backend/.env' });

async function checkCompanies() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const mcqCompanies = await MCQ.distinct('company', { isApproved: true });
  const codingCompanies = await CodingProblem.distinct('company', { isApproved: true });

  console.log('MCQ Companies:', mcqCompanies);
  console.log('Coding Companies:', codingCompanies);

  const allCompanies = new Set([...mcqCompanies, ...codingCompanies]);
  console.log('Unique Count:', allCompanies.size);
  console.log('All Unique:', Array.from(allCompanies));

  await mongoose.connection.close();
}

checkCompanies().catch(err => console.error(err));
