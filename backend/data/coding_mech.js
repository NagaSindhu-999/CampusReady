const problems = [
  {
    title: 'Calculate Reynolds Number',
    description: 'Calculate Reynolds Number (Re) given density (rho), velocity (V), characteristic length (D), and dynamic viscosity (mu).',
    inputFormat: 'Four space-separated floats: rho V D mu',
    outputFormat: 'Calculated Re rounded to 2 decimal places.',
    constraints: 'All values > 0\nmu > 0',
    sampleInput: '1000 2.5 0.1 0.001', // 1000 * 2.5 * 0.1 / 0.001 = 250 / 0.001 = 250000
    sampleOutput: '250000.00',
    testCases: [
      { input: '1000 2.5 0.1 0.001', expectedOutput: '250000.00', isHidden: false },
      { input: '1.2 10 2 0.000018', expectedOutput: '1333333.33', isHidden: false },
      { input: '1000 1 0.05 0.001', expectedOutput: '50000.00', isHidden: true },
      { input: '1.2 5 0.1 0.000018', expectedOutput: '33333.33', isHidden: true },
      { input: '1 1 1 1', expectedOutput: '1.00', isHidden: true },
      { input: '800 0.5 0.2 0.1', expectedOutput: '800.00', isHidden: true },
      { input: '998 2 0.02 0.001002', expectedOutput: '39840.32', isHidden: true },
      { input: '1000 0.1 0.1 0.001', expectedOutput: '10000.00', isHidden: true },
      { input: '1.2 15 0.05 0.000018', expectedOutput: '50000.00', isHidden: true },
      { input: '850 1 0.1 0.05', expectedOutput: '1700.00', isHidden: true }
    ],
    difficulty: 'Easy', branch: 'MECH', company: 'Tata Motors', topic: 'Fluid Mechanics',
    starterCodeJS: `const [rho, V, D, mu] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Re = rho * V * D / mu`,
    starterCodePython: `rho, V, D, mu = map(float, input().strip().split())\n# Re = rho * V * D / mu`,
    solution: `const [rho, V, D, mu] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst Re = (rho * V * D) / mu;\nconsole.log(Re.toFixed(2));`
  },
  {
    title: 'Calculate Thermal Efficiency of Otto Cycle',
    description: 'Calculate the thermal efficiency of an ideal Otto cycle given the compression ratio (r) and specific heat ratio (k).',
    inputFormat: 'Two space-separated floats: r k',
    outputFormat: 'Thermal efficiency as a percentage rounded to 2 decimal places.',
    constraints: '1 < r <= 20\n1 < k <= 1.67',
    sampleInput: '8 1.4',
    sampleOutput: '56.47', // 1 - 1 / (8^(0.4)) = 1 - 1 / 2.2974 = 1 - 0.435 = 0.5647 = 56.47%
    testCases: [
      { input: '8 1.4', expectedOutput: '56.47', isHidden: false },
      { input: '10 1.4', expectedOutput: '60.19', isHidden: false },
      { input: '9 1.4', expectedOutput: '58.48', isHidden: true },
      { input: '12 1.4', expectedOutput: '62.99', isHidden: true },
      { input: '8 1.3', expectedOutput: '46.40', isHidden: true },
      { input: '10 1.3', expectedOutput: '49.88', isHidden: true },
      { input: '15 1.4', expectedOutput: '66.15', isHidden: true },
      { input: '2 1.4', expectedOutput: '24.21', isHidden: true },
      { input: '6 1.4', expectedOutput: '51.16', isHidden: true },
      { input: '7 1.4', expectedOutput: '54.08', isHidden: true }
    ],
    difficulty: 'Medium', branch: 'MECH', company: 'Mahindra', topic: 'Thermodynamics',
    starterCodeJS: `const [r, k] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// n = 1 - 1 / (r ^ (k - 1))`,
    starterCodePython: `r, k = map(float, input().strip().split())\n# n = 1 - 1 / (r ** (k - 1))`,
    solution: `const [r, k] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst eff = 1 - (1 / Math.pow(r, k - 1));\nconsole.log((eff * 100).toFixed(2));`
  },
  {
    title: 'Stress and Strain Calculator',
    description: 'A cylindrical rod of length L (m) and diameter d (m) is subjected to a tensile force P (N). Given Youngs modulus E (Pa), calculate the normal stress (Pa) and the total elongation (m). Print both values separated by space rounded to 2 decimal places. Use PI=3.14159265.',
    inputFormat: 'Four space-separated floats: L d P E',
    outputFormat: 'Two space-separated floats: Stress Elongation, rounded to 2 decimals.',
    constraints: 'L, d, P, E > 0',
    sampleInput: '2 0.05 10000 200000000000', // L=2 d=0.05 P=10000 E=2e11
    sampleOutput: '5092958.18 0.00', // A=pi*d^2/4 = pi*0.0025/4 = 0.001963; Stress = P/A = 10000/.001963 = 5092958.18; DL = PL/AE = Stress*L/E = 5092958 * 2 / 2e11 = 5.09e-5 -> 0.00
    testCases: [
      { input: '2 0.05 10000 200000000000', expectedOutput: '5092958.18 0.00', isHidden: false },
      { input: '5 0.1 50000 200000000000', expectedOutput: '6366197.72 0.00', isHidden: false },
      { input: '10 0.2 1000000 200000000000', expectedOutput: '31830988.62 0.00', isHidden: true },
      { input: '1 0.01 5000 210000000000', expectedOutput: '63661977.24 0.00', isHidden: true },
      { input: '3 0.02 2000 70000000000', expectedOutput: '6366197.72 0.00', isHidden: true },
      { input: '4 0.04 15000 10000000000', expectedOutput: '11936620.73 0.00', isHidden: true },
      { input: '2 0.01 1000 50000000', expectedOutput: '12732395.45 0.51', isHidden: true }, // Stress = 1000/.00007854 = 12732395.45. DL = 12732395.45*2/5e7 = 0.509
      { input: '1 0.05 500 200000000000', expectedOutput: '254647.91 0.00', isHidden: true },
      { input: '5 0.05 30000 200000000000', expectedOutput: '15278874.54 0.00', isHidden: true },
      { input: '6 0.1 50000 70000000000', expectedOutput: '6366197.72 0.00', isHidden: true }
    ],
    difficulty: 'Hard', branch: 'MECH', company: 'Ashok Leyland', topic: 'Solid Mechanics',
    starterCodeJS: `const [L, d, P, E] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst PI = 3.14159265;\n// Calculate stress = P / A , Elongation = Stress * L / E`,
    starterCodePython: `L, d, P, E = map(float, input().strip().split())\nPI = 3.14159265\n# Calculate stress = P / A , Elongation = Stress * L / E`,
    solution: `const [L, d, P, E] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst PI = 3.14159265;\nconst A = PI * Math.pow(d, 2) / 4;\nconst stress = P / A;\nconst elong = stress * L / E;\nconsole.log(stress.toFixed(2) + ' ' + elong.toFixed(2));`
  }
];
module.exports = problems;
