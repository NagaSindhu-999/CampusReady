const problems = [
  {
    title: 'Series Resistance Calculator',
    description: 'Calculate the total equivalent resistance of n resistors connected in series.',
    inputFormat: 'A list of n space-separated floats representing resistance values in Ohms.',
    outputFormat: 'Total equivalent resistance rounded to 2 decimal places.',
    constraints: '1 <= N <= 1000\n0.1 <= R[i] <= 10000',
    sampleInput: '10.5 20.0 5.25',
    sampleOutput: '35.75',
    testCases: [
      { input: '10.5 20.0 5.25', expectedOutput: '35.75', isHidden: false },
      { input: '100', expectedOutput: '100.00', isHidden: false },
      { input: '1 2 3 4 5', expectedOutput: '15.00', isHidden: true },
      { input: '0.1 0.2', expectedOutput: '0.30', isHidden: true },
      { input: '1000 1000', expectedOutput: '2000.00', isHidden: true },
      { input: '3.33 3.33 3.33', expectedOutput: '9.99', isHidden: true },
      { input: '10 10 10 10 10', expectedOutput: '50.00', isHidden: true },
      { input: '1.2 3.4 5.6 7.8', expectedOutput: '18.00', isHidden: true },
      { input: '50 50', expectedOutput: '100.00', isHidden: true },
      { input: '99.9 0.1', expectedOutput: '100.00', isHidden: true }
    ],
    difficulty: 'Easy', branch: 'EEE', company: 'L&T', topic: 'Circuits',
    starterCodeJS: `const r = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Calculate total resistance`,
    starterCodePython: `r = list(map(float, input().strip().split()))\n# Calculate total resistance`,
    solution: `const r = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst sum = r.reduce((a, b) => a + b, 0);\nconsole.log(sum.toFixed(2));`
  },
  {
    title: 'Parallel Resistance Calculator',
    description: 'Calculate the total equivalent resistance of n resistors connected in parallel.',
    inputFormat: 'A list of n space-separated floats representing resistance in Ohms.',
    outputFormat: 'Equivalent resistance rounded to 2 decimal places.',
    constraints: '1 <= N <= 1000\n0.1 <= R[i] <= 10000',
    sampleInput: '10 10',
    sampleOutput: '5.00',
    testCases: [
      { input: '10 10', expectedOutput: '5.00', isHidden: false },
      { input: '100 200 300', expectedOutput: '54.55', isHidden: false },
      { input: '5', expectedOutput: '5.00', isHidden: true },
      { input: '50 50', expectedOutput: '25.00', isHidden: true },
      { input: '1 1 1 1', expectedOutput: '0.25', isHidden: true },
      { input: '1000 1', expectedOutput: '0.99', isHidden: true },
      { input: '10 20 30 40', expectedOutput: '4.80', isHidden: true },
      { input: '5 10', expectedOutput: '3.33', isHidden: true },
      { input: '33 66', expectedOutput: '22.00', isHidden: true },
      { input: '2 2 2', expectedOutput: '0.67', isHidden: true }
    ],
    difficulty: 'Medium', branch: 'EEE', company: 'ABB', topic: 'Circuits',
    starterCodeJS: `const r = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Calculate parallel resistance 1 / (1/R1 + 1/R2 + ...)`,
    starterCodePython: `r = list(map(float, input().strip().split()))\n# Calculate parallel resistance`,
    solution: `const r = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst invSum = r.reduce((a, b) => a + (1 / b), 0);\nconsole.log((1 / invSum).toFixed(2));`
  },
  {
    title: 'Resonant Frequency',
    description: 'Calculate the resonant frequency of a series RLC circuit given Inductance L (in Henry) and Capacitance C (in Farad). Use PI=3.14159265.',
    inputFormat: 'Two space-separated floats: L and C.',
    outputFormat: 'Resonant frequency f0 in Hertz, rounded to 2 decimal places.',
    constraints: '0.0001 <= L <= 100\n0.0000001 <= C <= 1',
    sampleInput: '0.01 0.0001', // L=0.01H, C=100uF
    sampleOutput: '159.15',
    testCases: [
      { input: '0.01 0.0001', expectedOutput: '159.15', isHidden: false }, // 1 / (2*pi*sqrt(L*C)) = 1 / (2*3.14159 * sqrt(1e-6)) = 1 / (.00628318) = 159.15
      { input: '1.0 0.000001', expectedOutput: '159.15', isHidden: false },
      { input: '0.5 0.5', expectedOutput: '0.32', isHidden: true }, // 1 / (2*pi*0.5) = 0.3183 -> 0.32
      { input: '0.001 0.001', expectedOutput: '159.15', isHidden: true },
      { input: '2 0.000002', expectedOutput: '79.58', isHidden: true }, // 1 / (2*pi*0.002) = 79.577
      { input: '0.0005 0.0002', expectedOutput: '503.29', isHidden: true },
      { input: '0.1 0.001', expectedOutput: '15.92', isHidden: true },
      { input: '0.2 0.002', expectedOutput: '7.96', isHidden: true },
      { input: '10 0.01', expectedOutput: '0.50', isHidden: true }, // sqrt(0.1) = 0.316 -> 2*pi*0.316 = 1.9869 -> 1/1.9869 = 0.503
      { input: '0.05 0.0005', expectedOutput: '31.83', isHidden: true }
    ],
    difficulty: 'Hard', branch: 'EEE', company: 'Siemens', topic: 'AC Circuits',
    starterCodeJS: `const [L, C] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst Math_PI = 3.14159265;\n// f0 = 1 / (2 * PI * sqrt(L * C))`,
    starterCodePython: `L, C = map(float, input().strip().split())\nMath_PI = 3.14159265\n# Calculate f0`,
    solution: `const [L, C] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst PI = 3.14159265;\nconst f0 = 1 / (2 * PI * Math.sqrt(L * C));\nconsole.log(f0.toFixed(2));`
  }
];
module.exports = problems;
