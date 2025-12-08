import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>l.split(''));


const maxJolts2 = (bank:string[])=>{
  const firstPositions:Record<string,number> = {}
  const lastPositions:Record<string,number> = {}
  let digit = '0';
  for(let i=0; i<bank.length; i++) {
    digit = bank[i];
    if (i < bank.length-1) { // first digit cannot be at last position
      if (firstPositions[digit] === undefined) {
        firstPositions[digit] = i;
      }
    }
    lastPositions[digit] = i;
  }
  // get the highest numbers firstpos, and the highest number comig after
  const digits = Object.keys(firstPositions).map(s=>Number(s));
  const firstDigit = Math.max(...digits);
  const availableDigits:number[] = Object.keys(lastPositions).filter(d => lastPositions[d] > firstPositions[firstDigit]).map(s=>Number(s))
  const secondDigit = Math.max(...availableDigits);

  return Number(`${firstDigit}${secondDigit}`);
}

const getFirstPosition = (bank:string[], marginLeft:number, marginRight:number) => {
  const firstPositions:Record<string,number> = {}
  let digit:string;
  for(let i=marginLeft+1; i <= marginRight; i++) {
    digit = bank[i];
    if (firstPositions[digit] === undefined) {
      firstPositions[digit] = i;
    }
  }
  return firstPositions;
}

const maxJolts = (bank:string[], batteries:number)=>{
  let jolts:string = '';
  let marginLeft = -1;
  for(let i=0; i<batteries; i++) {
    const marginRight = bank.length - (batteries-i);
    const firstPositions = getFirstPosition(bank, marginLeft, marginRight);

    const digits = Object.keys(firstPositions).map(s=>Number(s));
    const nextHighest = Math.max(...digits);
    marginLeft = firstPositions[nextHighest];

    jolts = `${jolts}${nextHighest}`;
    // console.log({jolts,nextHighest,marginLeft, marginRight,firstPositions, bank:bank.join('')})
  }
    return Number(jolts);
}


const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let jolts:number = 0;
  for(let i=0; i<input.length; i++) {
    jolts += maxJolts2(input[i]);
  }

  return jolts;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let jolts:number = 0;
  for(let i=0; i<input.length; i++) {
    jolts += maxJolts(input[i],12);
  }

  return jolts;
};

run({
  part1: {
    tests: [
      {
        input: `987654321111111`,
        expected: 98,
      },
      {
        input: `811111111111119`,
        expected: 89,
      },
      {
        input: `234234234234278`,
        expected: 78,
      },
      {
        input: `818181911112111`,
        expected: 92,
      },
      {
        input: `987654321111111
811111111111119
234234234234278
818181911112111`,
        expected: 357,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `987654321111111`,
        expected: 987654321111,
      },      
      {
        input: `811111111111119`,
        expected: 811111111119,
      },     
      {
        input: `234234234234278`,
        expected: 434234234278,
      },      
      {
        input: `818181911112111`,
        expected: 888911112111,
      },
      {
        input: `987654321111111
811111111111119
234234234234278
818181911112111`,
        expected: 3121910778619,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
