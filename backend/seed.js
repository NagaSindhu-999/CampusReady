require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const User = require('./models/User');
const Category = require('./models/Category');
const MCQ = require('./models/MCQ');
const CodingProblem = require('./models/CodingProblem');
const UserProgress = require('./models/UserProgress');

const seed = async () => {
  await connectDB();
  console.log('Connected. Seeding database...');

  // Clear existing
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    MCQ.deleteMany({}),
    CodingProblem.deleteMany({}),
    UserProgress.deleteMany({}),
  ]);
  console.log('Cleared existing data.');

  // Create admin user
  const admin = await User.create({
    name: 'Admin KITS',
    email: 'admin@kits.edu',
    password: 'Admin@123',
    role: 'admin',
    branch: 'CSE/IT',
    isVerified: true,
  });
  console.log('Admin created: admin@kits.edu / Admin@123');

  // Create student user
  const student = await User.create({
    name: 'Ravi Kumar',
    email: 'student@kits.edu',
    password: 'Student@123',
    role: 'student',
    branch: 'CSE/IT',
    rollNumber: '20CS001',
    isVerified: true,
  });
  await UserProgress.create({ user: student._id });
  console.log('Student created: student@kits.edu / Student@123');

  // Categories
  const branches = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];
  const companies = ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'HCL', 'Cognizant', 'Amazon'];

  await Category.insertMany([
    ...branches.map((b) => ({ name: b, type: 'branch', description: `${b} branch questions` })),
    ...companies.map((c) => ({ name: c, type: 'company', description: `${c} placement questions` })),
  ]);
  console.log('Categories seeded.');

  // MCQ Questions
  const mcqs = [
    {
      question: 'What is the time complexity of binary search?',
      options: [
        { text: 'O(n)', isCorrect: false },
        { text: 'O(log n)', isCorrect: true },
        { text: 'O(n log n)', isCorrect: false },
        { text: 'O(1)', isCorrect: false },
      ],
      explanation: 'Binary search divides the search space in half each step, resulting in O(log n) complexity.',
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'TCS',
      topic: 'Algorithms',
      createdBy: admin._id,
    },
    {
      question: 'Which data structure is used for BFS traversal?',
      options: [
        { text: 'Stack', isCorrect: false },
        { text: 'Queue', isCorrect: true },
        { text: 'Heap', isCorrect: false },
        { text: 'Tree', isCorrect: false },
      ],
      explanation: 'BFS uses a Queue (FIFO) to process nodes level by level.',
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Infosys',
      topic: 'Data Structures',
      createdBy: admin._id,
    },
    {
      question: 'What does SQL stand for?',
      options: [
        { text: 'Structured Query Language', isCorrect: true },
        { text: 'Simple Query Language', isCorrect: false },
        { text: 'Standard Query Library', isCorrect: false },
        { text: 'Sequential Query Language', isCorrect: false },
      ],
      explanation: 'SQL stands for Structured Query Language, used for relational database operations.',
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Wipro',
      topic: 'Databases',
      createdBy: admin._id,
    },
    {
      question: 'What is the output of: console.log(typeof null) in JavaScript?',
      options: [
        { text: 'null', isCorrect: false },
        { text: 'undefined', isCorrect: false },
        { text: 'object', isCorrect: true },
        { text: 'string', isCorrect: false },
      ],
      explanation: "typeof null returns 'object' — a well-known JavaScript quirk from the original implementation.",
      difficulty: 'Medium',
      branch: 'CSE/IT',
      company: 'Accenture',
      topic: 'JavaScript',
      createdBy: admin._id,
    },
    {
      question: 'Which OSI layer is responsible for routing?',
      options: [
        { text: 'Physical Layer', isCorrect: false },
        { text: 'Data Link Layer', isCorrect: false },
        { text: 'Network Layer', isCorrect: true },
        { text: 'Transport Layer', isCorrect: false },
      ],
      explanation: 'The Network Layer (Layer 3) handles logical addressing and routing of packets.',
      difficulty: 'Medium',
      branch: 'ECE',
      company: 'General',
      topic: 'Networking',
      createdBy: admin._id,
    },
    {
      question: 'What is Kirchhoff\'s Current Law (KCL)?',
      options: [
        { text: 'Sum of voltages in a loop is zero', isCorrect: false },
        { text: 'Sum of currents at a node is zero', isCorrect: true },
        { text: 'Current is proportional to resistance', isCorrect: false },
        { text: 'Power = Voltage × Current', isCorrect: false },
      ],
      explanation: 'KCL states that the algebraic sum of all currents entering and leaving a node equals zero.',
      difficulty: 'Easy',
      branch: 'EEE',
      company: 'General',
      topic: 'Circuit Theory',
      createdBy: admin._id,
    },
    {
      question: 'What is the purpose of a MOSFET gate terminal?',
      options: [
        { text: 'To carry the main current', isCorrect: false },
        { text: 'To control the channel conductivity', isCorrect: true },
        { text: 'To provide a ground reference', isCorrect: false },
        { text: 'To amplify the source voltage', isCorrect: false },
      ],
      explanation: 'The gate terminal controls the conductivity of the channel between drain and source by applying voltage.',
      difficulty: 'Medium',
      branch: 'ECE',
      company: 'General',
      topic: 'Electronics',
      createdBy: admin._id,
    },
    {
      question: 'What is the process of converting high-level code to machine language called?',
      options: [
        { text: 'Interpretation', isCorrect: false },
        { text: 'Compilation', isCorrect: true },
        { text: 'Linking', isCorrect: false },
        { text: 'Assembling', isCorrect: false },
      ],
      explanation: 'Compilation is the complete translation of high-level source code to machine code by a compiler.',
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Capgemini',
      topic: 'Compilers',
      createdBy: admin._id,
    },
    {
      question: 'In object-oriented programming, what is encapsulation?',
      options: [
        { text: 'Inheriting properties from a parent class', isCorrect: false },
        { text: 'Defining multiple forms of a method', isCorrect: false },
        { text: 'Bundling data and methods that operate on it in a single unit', isCorrect: true },
        { text: 'Creating abstract interfaces', isCorrect: false },
      ],
      explanation: 'Encapsulation is the concept of wrapping data (fields) and methods into a single class, hiding internal details.',
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'HCL',
      topic: 'OOP',
      createdBy: admin._id,
    },
    {
      question: 'What is the worst-case time complexity of QuickSort?',
      options: [
        { text: 'O(n log n)', isCorrect: false },
        { text: 'O(n)', isCorrect: false },
        { text: 'O(n²)', isCorrect: true },
        { text: 'O(log n)', isCorrect: false },
      ],
      explanation: 'QuickSort has a worst-case of O(n²) when the pivot is always the smallest or largest element (already sorted array).',
      difficulty: 'Medium',
      branch: 'CSE/IT',
      company: 'Amazon',
      topic: 'Algorithms',
      createdBy: admin._id,
    },
    {
      question: 'Which HTTP method is idempotent but not safe?',
      options: [
        { text: 'GET', isCorrect: false },
        { text: 'POST', isCorrect: false },
        { text: 'PUT', isCorrect: true },
        { text: 'PATCH', isCorrect: false },
      ],
      explanation: 'PUT is idempotent (multiple identical requests have same result) but not safe because it modifies resources.',
      difficulty: 'Hard',
      branch: 'CSE/IT',
      company: 'HCL',
      topic: 'Web APIs',
      createdBy: admin._id,
    },
    {
      question: 'What design pattern does the `new` keyword in JavaScript use?',
      options: [
        { text: 'Singleton', isCorrect: false },
        { text: 'Factory', isCorrect: false },
        { text: 'Constructor', isCorrect: true },
        { text: 'Prototype', isCorrect: false },
      ],
      explanation: 'The `new` keyword invokes the Constructor pattern, creating object instances from constructor functions or classes.',
      difficulty: 'Medium',
      branch: 'CSE/IT',
      company: 'Cognizant',
      topic: 'JavaScript',
      createdBy: admin._id,
    },
  ];

  await MCQ.insertMany(mcqs);
  console.log(`${mcqs.length} MCQs seeded.`);

  // Coding Problems
  const problems = [
    {
      title: 'Reverse a String',
      description: 'Write a function that takes a string as input and returns the string reversed.\n\nThis is a common interview question asked at TCS, Infosys, and Wipro.',
      inputFormat: 'A single string `s`',
      outputFormat: 'The reversed string',
      constraints: '1 <= s.length <= 10000',
      sampleInput: 'hello',
      sampleOutput: 'olleh',
      testCases: [
        { input: 'hello', expectedOutput: 'olleh', isHidden: false },
        { input: 'racecar', expectedOutput: 'racecar', isHidden: false },
        { input: 'abcde', expectedOutput: 'edcba', isHidden: true },
      ],
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'TCS',
      topic: 'Strings',
      starterCodeJs: `// Reverse a String
function reverseString(s) {
  // Write your solution here
  
}

// Read input
const input = readline();
console.log(reverseString(input));`,
      starterCodePy: `# Reverse a String
def reverse_string(s):
    # Write your solution here
    pass

import sys
s = input()
print(reverse_string(s))`,
      createdBy: admin._id,
    },
    {
      title: 'Check Palindrome',
      description: 'Given a string, determine if it is a palindrome. A palindrome reads the same forwards and backwards. Ignore case.\n\nCommonly asked in Infosys and Wipro campus drives.',
      inputFormat: 'A single string `s`',
      outputFormat: 'Print `true` if palindrome, else `false`',
      constraints: '1 <= s.length <= 1000, string contains only alphanumeric characters',
      sampleInput: 'racecar',
      sampleOutput: 'true',
      testCases: [
        { input: 'racecar', expectedOutput: 'true', isHidden: false },
        { input: 'hello', expectedOutput: 'false', isHidden: false },
        { input: 'Madam', expectedOutput: 'true', isHidden: true },
        { input: 'abcba', expectedOutput: 'true', isHidden: true },
      ],
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Infosys',
      topic: 'Strings',
      starterCodeJs: `// Check Palindrome
function isPalindrome(s) {
  // Write your solution here
  
}

const input = readline();
console.log(isPalindrome(input.toLowerCase()));`,
      starterCodePy: `# Check Palindrome
def is_palindrome(s):
    # Write your solution here
    pass

s = input()
print(str(is_palindrome(s.lower())).lower())`,
      createdBy: admin._id,
    },
    {
      title: 'Find Maximum Element',
      description: 'Given an array of integers, find and print the maximum element.\n\nThis problem is frequently asked in TCS NQT and Capgemini assessments.',
      inputFormat: 'First line: integer `n` (size of array). Second line: `n` space-separated integers.',
      outputFormat: 'Print the maximum integer in the array.',
      constraints: '1 <= n <= 100000, -10^9 <= arr[i] <= 10^9',
      sampleInput: '5\n3 1 4 1 5',
      sampleOutput: '5',
      testCases: [
        { input: '5\n3 1 4 1 5', expectedOutput: '5', isHidden: false },
        { input: '3\n-2 -1 -5', expectedOutput: '-1', isHidden: false },
        { input: '1\n42', expectedOutput: '42', isHidden: true },
      ],
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Capgemini',
      topic: 'Arrays',
      starterCodeJs: `// Find Maximum Element
function findMax(arr) {
  // Write your solution here
  
}

const n = parseInt(readline());
const arr = readline().split(' ').map(Number);
console.log(findMax(arr));`,
      starterCodePy: `# Find Maximum Element
def find_max(arr):
    # Write your solution here
    pass

n = int(input())
arr = list(map(int, input().split()))
print(find_max(arr))`,
      createdBy: admin._id,
    },
    {
      title: 'Fibonacci Series',
      description: 'Given a number `n`, print the first `n` numbers of the Fibonacci series, space-separated.\n\nFibonacci: 0, 1, 1, 2, 3, 5, 8, ...\nAsked in Cognizant GenC and Wipro NLTH.',
      inputFormat: 'A single integer `n`',
      outputFormat: 'Space-separated first `n` Fibonacci numbers',
      constraints: '1 <= n <= 30',
      sampleInput: '7',
      sampleOutput: '0 1 1 2 3 5 8',
      testCases: [
        { input: '7', expectedOutput: '0 1 1 2 3 5 8', isHidden: false },
        { input: '1', expectedOutput: '0', isHidden: false },
        { input: '10', expectedOutput: '0 1 1 2 3 5 8 13 21 34', isHidden: true },
      ],
      difficulty: 'Easy',
      branch: 'CSE/IT',
      company: 'Wipro',
      topic: 'Dynamic Programming',
      starterCodeJs: `// Fibonacci Series
function fibonacci(n) {
  // Return array of first n fibonacci numbers
  
}

const n = parseInt(readline());
console.log(fibonacci(n).join(' '));`,
      starterCodePy: `# Fibonacci Series
def fibonacci(n):
    # Return list of first n fibonacci numbers
    pass

n = int(input())
print(*fibonacci(n))`,
      createdBy: admin._id,
    },
    {
      title: 'Two Sum',
      description: 'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Assume exactly one solution exists.\n\nClassic problem asked in Amazon and Microsoft interviews.',
      inputFormat: 'Line 1: integer `n`. Line 2: `n` space-separated integers. Line 3: target integer.',
      outputFormat: 'Two space-separated indices (0-indexed).',
      constraints: '2 <= n <= 10000, -10^9 <= nums[i] <= 10^9, answers exist and are unique',
      sampleInput: '4\n2 7 11 15\n9',
      sampleOutput: '0 1',
      testCases: [
        { input: '4\n2 7 11 15\n9', expectedOutput: '0 1', isHidden: false },
        { input: '3\n3 2 4\n6', expectedOutput: '1 2', isHidden: false },
        { input: '2\n3 3\n6', expectedOutput: '0 1', isHidden: true },
      ],
      difficulty: 'Medium',
      branch: 'CSE/IT',
      company: 'Amazon',
      topic: 'Arrays / Hash Map',
      starterCodeJs: `// Two Sum
function twoSum(nums, target) {
  // Return [index1, index2]
  
}

const n = parseInt(readline());
const nums = readline().split(' ').map(Number);
const target = parseInt(readline());
const result = twoSum(nums, target);
console.log(result[0] + ' ' + result[1]);`,
      starterCodePy: `# Two Sum
def two_sum(nums, target):
    # Return [index1, index2]
    pass

n = int(input())
nums = list(map(int, input().split()))
target = int(input())
result = two_sum(nums, target)
print(result[0], result[1])`,
      createdBy: admin._id,
    },
  ];

  await CodingProblem.insertMany(problems);
  console.log(`${problems.length} coding problems seeded.`);

  console.log('\n✅ Database seeded successfully!');
  console.log('-----------------------------------');
  console.log('Admin Login:   admin@kits.edu     / Admin@123');
  console.log('Student Login: student@kits.edu   / Student@123');
  console.log('-----------------------------------');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
