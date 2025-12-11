import run from "aocrunner";

interface Machine {
  lights: boolean[];
  buttons: number[][];
  joltage: number[];
}

const parseInput = (rawInput: string) => {
  const regexp = new RegExp(/\[(.*)\] (.*)\ {(.*)\}/);
  return rawInput.split('\n').map(machine => {
    const groups = regexp.exec(machine);
    const lights = groups![1].split('').map(l=>l==='#');
    const buttons = groups![2].split(' ').map(g=>g.replace('(','').replace(')','').split(',').map(n=>Number(n)));
    const joltage = groups![3].split(',').map(n=>Number(n));

    return {
      lights, buttons, joltage
    } as Machine
  });
};

let smallestAttempts:number|undefined = undefined;

const switchLights = (lights:boolean[], machine:Machine, attempts?:number) => {
  if (!attempts) {
    attempts = 0;
  }

  if (attempts > 10) {
    return attempts;
  }


  if (smallestAttempts !== undefined && smallestAttempts <= attempts) {
    return smallestAttempts;
  }

  const goal = machine.lights;
  const lightsCorrect = lights.reduce((prev:boolean, cur:boolean, i:number) => prev && lights[i] === goal[i], true);
  if (lightsCorrect) {
    //console.log('found correct position in ', attempts, 'attempts:', lights);
    smallestAttempts = attempts;  
    //console.log({smallestAttempts})
    return attempts; 
  }
  //console.log('not correct')

  const needToToggle = lights.map((l,i)=>l!==goal[i] ? i : undefined).filter(n=>n!==undefined);
  const possibleButtons = machine.buttons.filter(button=>button.map(wiring=>needToToggle.includes(wiring)).includes(true));
  //console.log({lightsCorrect, needToToggle, possibleButtons, attempts, smallestAttempts})

  for(let i=0; i<possibleButtons.length; i++) {
    const newLights = [...lights];
    // toggle lights
    const appliedButton = possibleButtons[i];
    appliedButton.forEach(b=>newLights[b] = !newLights[b]);
    //console.log('apply button', appliedButton, 'to', lights, '->', newLights);
    switchLights(newLights, machine, attempts+1);
  }

  //console.log({lightsCorrect, needToToggle, possibleButtons, attempts, smallestAttempts})
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let total = 0;
  //console.log(input)
  for(let i=0; i<input.length; i++) {
    smallestAttempts = undefined;
    const machine = input[i];
    const offLights = machine.lights.map(light=>false); 
    switchLights(offLights, machine)
    total += smallestAttempts!;
  }

  return total;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}`,
        expected: 2,
      },
      {
        input: `[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}`,
        expected: 3,
      },
      {
        input: `[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
        expected: 2,
      },
      {
        input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
        expected: 7,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
