import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(s=>({direction:s.substring(0,1), distance:parseInt(s.substring(1), 10)} as Rotation));

interface Rotation {
  direction: 'L'|'R';
  distance: number;
}

const START_POSITION = 50;
const DIAL = 100;

const mod = (d:number) => (d+(DIAL*2)) % DIAL;


const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  
  let reachedZero = 0;
  let currentPosition = START_POSITION;
  input.forEach(r=>{
    currentPosition += (r.direction === 'L' ? -1 : +1) * r.distance;
    currentPosition = mod(currentPosition);
    if (currentPosition === 0) {
      reachedZero++;
    };
  })

  return reachedZero;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  
  let reachedZero = 0;
  let currentPosition = START_POSITION;
  let previousPosition = START_POSITION;
  input.forEach(r=>{
    const remainingTicks = r.direction ==='R' ? DIAL - currentPosition : currentPosition;
    const fullRotations = Math.floor(r.distance / DIAL);
    const restDistance = mod(r.distance);

    if (remainingTicks!==0 && restDistance >= remainingTicks) {
      reachedZero++;
    }
    currentPosition += (r.direction === 'L' ? -1 : +1) * restDistance;
    currentPosition = mod(currentPosition);
    reachedZero += fullRotations;

    previousPosition = currentPosition;

    return reachedZero;
  })

  return reachedZero;
};

run({
  part1: {
    tests: [
      {
        input: `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`,
        expected: 3,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`,
        expected: 6,
      },     
      {
        input: `L68`,
        expected: 1,
      },
      {
        input: `L368`,
        expected: 4,
      },
      {
        input: `L58
R8`,
        expected: 2,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
