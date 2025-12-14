import run from "aocrunner";


type Operator = '+'|'*'

interface Problem {
  numbers: number[];
  operator: Operator
}

const parseInput1 = (rawInput: string) => {
  const lines = rawInput.split('\n').map(line=>line.split(' ').filter(s=>s));
    if (!lines[0] || lines[0]) { // repair bloody testhandling
    lines.shift();
  }
  // console.log(lines)
  const operators = lines.pop() as Operator[];
  if (!operators) {
    throw new Error('input too short');
  }

  const problems:Problem[] = [];
  for (let column=0; column<lines[0].length; column++) {
    const numbers = [];
    for (let row=0; row<lines.length; row++) {
      numbers.push(Number(lines[row][column]));
    }
    problems.push({
      numbers, operator:operators[column]
    })
  }
  return problems;
}

const parseInput2 = (rawInput: string) => {
  // console.log('#' + rawInput + '#')
  const lines = rawInput.split('\n');
  if (!lines[0]) { // repair bloody testhandling
    lines.shift();
  }
  // console.log({lines});
  const operators = lines.pop()?.replaceAll(/ +/g,' ').trim().split(' ') as Operator[];
  if (!operators) {
    throw new Error('input too short');
  }
  operators.reverse();

  const transposed:string[][] = [];
  for (let i=0; i<lines.length; i++) {
    const line = lines[i].split('');
    for (let j=0; j<line.length; j++) {
      const digit = line[j];

      if (!transposed[j]) {
        transposed[j] = [];
      }
      transposed[j][i] = digit;
    }
  }

  const cNumbers:number[][] = [[]];
  for (let i=transposed.length-1; i>=0; i--) {
    transposed[i] = transposed[i].filter(s=>s.trim());
    if (transposed[i].length !== 0) {
      cNumbers[cNumbers.length-1].push(Number(transposed[i].join('')))
    } else {
      cNumbers.push([]);
    }
  }

  const problems:Problem[] = []
  for (let i=0; i<cNumbers.length; i++) {
    problems.push({
      numbers: cNumbers[i],
      operator: operators[i]
    })
  }

  return problems
}

const part1 = (rawInput: string) => {
  const input = parseInput1(rawInput);
  // console.log(input)

  let result = 0;
  for (let i=0; i<input.length; i++) {
    const problem = input[i];
    result += eval(problem.numbers.join(problem.operator))
  }

  return result;
};

const part2 = (rawInput: string) => {
  const input = parseInput2(rawInput);

  // console.log(input)

  let result = 0;
  for (let i=0; i<input.length; i++) {
    const problem = input[i];
    result += eval(problem.numbers.join(problem.operator))
  }

  return result;
};

run({
  part1: {
    tests: [
      {
        input: `
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   + `,
        expected: 4277556,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `,
        expected: 3263827,
      },
      {
        input: `
   4
 242
8515
9136
+   `,
        expected: (4256+413+251+89),
      },
      {
        input: `
8621    4
3732  242
 346 8515
 797 9136
+    +   `,
        expected: (4256+413+251+89) + (1267+2349+6737+83),
      },
      {
        input: `
 6 8621    4
58 3732  242
44  346 8515
14  797 9136
*  +    +   `,
        expected: (4256+413+251+89) + (1267+2349+6737+83) + (6844*541),
      },
      {
        input: `
8    6 8621    4
7   58 3732  242
614 44  346 8515
695 14  797 9136
*   *  +    +   `,
        expected: (4256+413+251+89) + (1267+2349+6737+83) + (6844*541) + (45*19*8766),
      },
      {
        input: `
1   8    6 8621    4
511 7   58 3732  242
977 614 44  346 8515
594 695 14  797 9136
*   *   *  +    +   `,
        expected: (4256+413+251+89) + (1267+2349+6737+83) + (6844*541) + (45*19*8766) + (174*179*1595),
      },
    ],
    solution: part2,
  },
  trimTestInputs: false,
  onlyTests: false,
});
