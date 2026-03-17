const problems = [
  {
    title: 'Void Ratio and Porosity Calculator',
    description: 'Calculate the void ratio (e) and porosity (n) given the total volume (V) and the volume of solids (Vs).',
    inputFormat: 'Two space-separated floats: V Vs',
    outputFormat: 'Two space-separated floats: e n, rounded to 2 decimals.',
    constraints: 'V > Vs > 0',
    sampleInput: '100 60',
    sampleOutput: '0.67 0.40', // Vv = V - Vs = 100 - 60 = 40; e = Vv/Vs = 40/60 = 0.67; n = Vv/V = 40/100 = 0.40.
    testCases: [
      { input: '100 60', expectedOutput: '0.67 0.40', isHidden: false },
      { input: '50 30', expectedOutput: '0.67 0.40', isHidden: false },
      { input: '10 5', expectedOutput: '1.00 0.50', isHidden: true },
      { input: '1 0.5', expectedOutput: '1.00 0.50', isHidden: true },
      { input: '12 8', expectedOutput: '0.50 0.33', isHidden: true },
      { input: '2 1.5', expectedOutput: '0.33 0.25', isHidden: true },
      { input: '100 90', expectedOutput: '0.11 0.10', isHidden: true },
      { input: '10 1', expectedOutput: '9.00 0.90', isHidden: true },
      { input: '5 2', expectedOutput: '1.50 0.60', isHidden: true },
      { input: '100 25', expectedOutput: '3.00 0.75', isHidden: true }
    ],
    difficulty: 'Easy', branch: 'CIVIL', company: 'L&T Construction', topic: 'Geotechnical Engineering',
    starterCodeJS: `const [V, Vs] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Calculate void ratio e = Vv/Vs, porosity n = Vv/V`,
    starterCodePython: `V, Vs = map(float, input().strip().split())\n# Calculate void ratio e = Vv/Vs, porosity n = Vv/V`,
    solution: `const [V, Vs] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst Vv = V - Vs;\nconst e = Vv / Vs;\nconst n = Vv / V;\nconsole.log(e.toFixed(2) + ' ' + n.toFixed(2));`
  },
  {
    title: 'Manning Equation Solver',
    description: 'Calculate flow velocity (V) in open channel using Manning equation: V = (1/n) * R^(2/3) * S^(1/2).\nGiven Manning\'s n, Hydraulic radius R (m), and Channel slope S.',
    inputFormat: 'Three space-separated floats: n R S',
    outputFormat: 'Calculated flow velocity V rounded to 2 decimal places.',
    constraints: 'n, R, S > 0',
    sampleInput: '0.013 1.5 0.001',
    sampleOutput: '3.19', // (1/0.013)*(1.5^0.666)*sqrt(0.001) = 76.92 * 1.31 * .0316 = 3.19
    testCases: [
      { input: '0.013 1.5 0.001', expectedOutput: '3.19', isHidden: false },
      { input: '0.035 2 0.005', expectedOutput: '3.21', isHidden: false },
      { input: '0.015 1 0.002', expectedOutput: '2.98', isHidden: true },
      { input: '0.02 0.5 0.01', expectedOutput: '3.15', isHidden: true },
      { input: '0.01 3 0.0005', expectedOutput: '4.65', isHidden: true },
      { input: '0.03 1.2 0.003', expectedOutput: '2.06', isHidden: true },
      { input: '0.014 0.8 0.008', expectedOutput: '5.51', isHidden: true },
      { input: '0.025 2.5 0.001', expectedOutput: '2.33', isHidden: true },
      { input: '0.012 1.5 0.002', expectedOutput: '4.88', isHidden: true },
      { input: '0.04 0.3 0.05', expectedOutput: '2.51', isHidden: true }
    ],
    difficulty: 'Medium', branch: 'CIVIL', company: 'Afcons', topic: 'Fluid Mechanics',
    starterCodeJS: `const [n, R, S] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// V = (1/n) * (R^(2/3)) * sqrt(S)`,
    starterCodePython: `n_val, R, S = map(float, input().strip().split())\n# V = (1/n) * (R**(2/3)) * (S**0.5)`,
    solution: `const [n, R, S] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst V = (1 / n) * Math.pow(R, 2/3) * Math.sqrt(S);\nconsole.log(V.toFixed(2));`
  },
  {
    title: 'Simply Supported Beam Reactions',
    description: 'Calculate the vertical support reactions (R_left, R_right) for a simply supported beam of length L (m) with a single point load P (N) located at distance a (m) from the left support.',
    inputFormat: 'Three space-separated floats: L P a',
    outputFormat: 'Two space-separated floats: R_left R_right, rounded to 2 decimal places.',
    constraints: '0 <= a <= L\nL, P > 0',
    sampleInput: '10 500 4',
    sampleOutput: '300.00 200.00', // R_right = P*a/L = 500*4/10 = 200; R_left = P*(L-a)/L = 500*6/10 = 300
    testCases: [
      { input: '10 500 4', expectedOutput: '300.00 200.00', isHidden: false },
      { input: '6 1000 3', expectedOutput: '500.00 500.00', isHidden: false },
      { input: '8 2000 0', expectedOutput: '2000.00 0.00', isHidden: true },
      { input: '8 2000 8', expectedOutput: '0.00 2000.00', isHidden: true },
      { input: '5 500 1', expectedOutput: '400.00 100.00', isHidden: true },
      { input: '15 2500 5', expectedOutput: '1666.67 833.33', isHidden: true },
      { input: '12 1800 6', expectedOutput: '900.00 900.00', isHidden: true },
      { input: '4 800 2.5', expectedOutput: '300.00 500.00', isHidden: true },
      { input: '20 5000 18', expectedOutput: '500.00 4500.00', isHidden: true },
      { input: '7 1400 3.5', expectedOutput: '700.00 700.00', isHidden: true }
    ],
    difficulty: 'Hard', branch: 'CIVIL', company: 'Shapoorji Pallonji', topic: 'Structural Engineering',
    starterCodeJS: `const [L, P, a] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\n// Calculate reactions R_left and R_right`,
    starterCodePython: `L, P, a = map(float, input().strip().split())\n# Calculate reactions R_left and R_right`,
    solution: `const [L, P, a] = require('fs').readFileSync('/dev/stdin','utf8').trim().split(' ').map(Number);\nconst right = (P * a) / L;\nconst left = P - right;\nconsole.log(left.toFixed(2) + ' ' + right.toFixed(2));`
  }
];
module.exports = problems;
