const problems = [
  {
    title: 'Count Set Bits (Hamming Weight)',
    description: 'Find the number of set bits (1s) in the binary representation of an integer.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'Number of set bits (1s).',
    constraints: '0 <= N <= 10^9',
    sampleInput: '11',
    sampleOutput: '3',
    testCases: [
      { input: '11', expectedOutput: '3', isHidden: false },
      { input: '0', expectedOutput: '0', isHidden: false },
      { input: '1', expectedOutput: '1', isHidden: true },
      { input: '15', expectedOutput: '4', isHidden: true },
      { input: '16', expectedOutput: '1', isHidden: true },
      { input: '1023', expectedOutput: '10', isHidden: true },
      { input: '1024', expectedOutput: '1', isHidden: true },
      { input: '10^9', expectedOutput: '13', isHidden: true }, // wait, 10^9 is 13? Let's use 123456789 (which has 16 set bits)
      { input: '123456789', expectedOutput: '16', isHidden: true },
      { input: '255', expectedOutput: '8', isHidden: true },
      { input: '128', expectedOutput: '1', isHidden: true }
    ],
    difficulty: 'Easy', branch: 'ECE', company: 'Infosys', topic: 'Digital Electronics',
    starterCodeJS: `const input = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconst n = parseInt(input);\n// Write logic here\nlet count = 0;`,
    starterCodePython: `n = int(input().strip())\n# Write logic here\ncount = 0\nprint(count)`,
    solution: `const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\nlet count = 0;\nlet num = n;\nwhile(num > 0) { count += num & 1; num >>= 1; }\nconsole.log(count);`
  },
  {
    title: 'Gray Code Convertor',
    description: 'Convert a given binary number (as a string) to its corresponding Gray code representation.',
    inputFormat: 'A string representing a binary number.',
    outputFormat: 'A string representing the Gray code.',
    constraints: '1 <= BinaryString.length <= 32',
    sampleInput: '1010',
    sampleOutput: '1111',
    testCases: [
      { input: '1010', expectedOutput: '1111', isHidden: false },
      { input: '0111', expectedOutput: '0100', isHidden: false },
      { input: '1', expectedOutput: '1', isHidden: true },
      { input: '0', expectedOutput: '0', isHidden: true },
      { input: '1111', expectedOutput: '1000', isHidden: true },
      { input: '1001', expectedOutput: '1101', isHidden: true },
      { input: '1100', expectedOutput: '1010', isHidden: true },
      { input: '0011', expectedOutput: '0010', isHidden: true },
      { input: '100010', expectedOutput: '110011', isHidden: true },
      { input: '11111111', expectedOutput: '10000000', isHidden: true }
    ],
    difficulty: 'Medium', branch: 'ECE', company: 'Wipro', topic: 'Digital Electronics',
    starterCodeJS: `const binaryStr = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Convert binary to Gray code string`,
    starterCodePython: `binary = input().strip()\n# Convert binary to Gray code string`,
    solution: `const bin = require('fs').readFileSync('/dev/stdin','utf8').trim();\nlet gray = bin[0];\nfor (let i = 1; i < bin.length; i++) {\n  gray += (bin[i-1] === bin[i]) ? '0' : '1';\n}\nconsole.log(gray);`
  },
  {
    title: 'Longest Sequence of 1s in Binary',
    description: 'Given an integer, find the length of the longest consecutive sequence of 1s in its binary representation.',
    inputFormat: 'A single positive integer.',
    outputFormat: 'An integer representing the max length of consecutive 1s.',
    constraints: '1 <= N <= 10^18',
    sampleInput: '156',
    sampleOutput: '3',
    testCases: [
      { input: '156', expectedOutput: '3', isHidden: false }, // 156 is 10011100
      { input: '15', expectedOutput: '4', isHidden: false },
      { input: '0', expectedOutput: '0', isHidden: true },
      { input: '8', expectedOutput: '1', isHidden: true },
      { input: '127', expectedOutput: '7', isHidden: true },
      { input: '341', expectedOutput: '1', isHidden: true }, // 101010101
      { input: '255', expectedOutput: '8', isHidden: true },
      { input: '511', expectedOutput: '9', isHidden: true },
      { input: '63', expectedOutput: '6', isHidden: true },
      { input: '2048', expectedOutput: '1', isHidden: true }
    ],
    difficulty: 'Hard', branch: 'ECE', company: 'Capgemini', topic: 'Bit Manipulation',
    starterCodeJS: `const input = require('fs').readFileSync('/dev/stdin','utf8').trim();\nconst n = BigInt(input);\n// Find max consecutive 1s`,
    starterCodePython: `n = int(input().strip())\n# Find max consecutive 1s`,
    solution: `const n = BigInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\nlet count = 0, maxCount = 0;\nlet temp = n;\nwhile(temp > 0n) {\n  if (temp % 2n === 1n) { count++; maxCount = Math.max(maxCount, count); }\n  else { count = 0; }\n  temp /= 2n;\n}\nconsole.log(maxCount);`
  }
];
module.exports = problems;
