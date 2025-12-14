import run from "aocrunner";

interface Machine {
  lights: boolean[];
  buttons: number[][];
  joltage: number[];
  maxPresses: number[]; // needed for part II
}

const parseInput = (rawInput: string) => {
  const regexp = new RegExp(/\[(.*)\] (.*)\ {(.*)\}/);
  return rawInput.split('\n').map(machine => {
    const groups = regexp.exec(machine);
    const lights = groups![1].split('').map(l=>l==='#');
    const buttons = groups![2].split(' ').map(g=>g.replace('(','').replace(')','').split(',').map(n=>Number(n)));
    const joltage = groups![3].split(',').map(n=>Number(n));
    // buttons.sort((a,b) => b.length-a.length);

    // prepare for part II
    const maxPresses = buttons.map(button=>Math.min(...(button.map(wire=>joltage[wire]))));

    return {
      lights, buttons, joltage, maxPresses
    } as Machine
  });
};

let smallestAttemptsLights:number|undefined = undefined;

const switchLights = (lights:boolean[], machine:Machine, attempts?:number) => {
  if (!attempts) {
    attempts = 0;
  }

  if (attempts > 10) {
    return attempts;
  }


  if (smallestAttemptsLights !== undefined && smallestAttemptsLights <= attempts) {
    return smallestAttemptsLights;
  }

  const goal = machine.lights;
  const lightsCorrect = lights.reduce((prev:boolean, cur:boolean, i:number) => prev && lights[i] === goal[i], true);
  if (lightsCorrect) {
    //console.log('found correct position in ', attempts, 'attempts:', lights);
    smallestAttemptsLights = attempts;  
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

let smallestAttemptsCounters:number|undefined = undefined;

const switchCounters_not_scaling = (counters:number[], machine:Machine, attempts?:number) => {
  if (!attempts) {
    attempts = 0;
  }

  if (attempts > 12) {
    return attempts;
  }

  if (smallestAttemptsCounters !== undefined && smallestAttemptsCounters <= attempts) {
    return smallestAttemptsCounters;
  }

  const goal = machine.joltage;
  const countersTooHigh = counters.reduce((prev:boolean, cur:number, i:number) => prev || counters[i] > goal[i], false);
  if (countersTooHigh) {
    // console.log('too high', counters)
    return attempts;
  }
  // console.log({counters, attempts, goal})

  const countersCorrect = counters.reduce((prev:boolean, cur:number, i:number) => prev && counters[i] === goal[i], true);
  if (countersCorrect) {
    // console.log('found correct position in ', attempts, 'attempts:', counters);
    smallestAttemptsCounters = attempts;  
    // console.log({smallestAttemptsCounters})
    return attempts; 
  }

  const needToToggle = counters.map((l,i)=>l<goal[i] ? i : undefined).filter(n=>n!==undefined);
  const possibleButtons = machine.buttons.filter(button=>button.map(wiring=>needToToggle.includes(wiring)).includes(true));
  // console.log({needToToggle, possibleButtons, attempts, smallestAttemptsCounters})

  for(let i=0; i<possibleButtons.length; i++) {
    const newCounters = [...counters];
    // toggle lights
    const appliedButton = possibleButtons[i];
    appliedButton.forEach(b=>newCounters[b]++);
    //console.log('apply button', appliedButton, 'to', lights, '->', newLights);
    switchCounters_not_scaling(newCounters, machine, attempts+1);
  }

  //console.log({lightsCorrect, needToToggle, possibleButtons, attempts, smallestAttempts})
}

// presses: used to avoid isomorphism created by different press orders
const switchCounters__also_not_scaling = (counters:number[], machine:Machine, pressedButtons?:number[], pressedCache?:Record<string, number[]>) => {
    if (!pressedButtons) {
      pressedButtons = machine.buttons.map(b=>0);
    }
    if (!pressedCache) {
      const k = machine.buttons.map(b=>'0').join('-')
      pressedCache = {};
      pressedCache[k] = machine.buttons.map(b=>0);
    }

    const attempts = pressedButtons.reduce((prev,cur)=>prev+cur, 0);
    // console.log(attempts);

    // if (attempts > 25) {
    //   return pressedButtons;
    // }


    if (smallestAttemptsCounters !== undefined && smallestAttemptsCounters <= attempts) {
      return smallestAttemptsCounters;
    }
    // console.log({attempts, counters, buttons:machine.buttons, presses});

    const goal = machine.joltage;
    const countersCorrect = counters.reduce((prev:boolean, _cur:number, i:number) => prev && counters[i] === goal[i], true);
    if (countersCorrect) {
      // console.log('found correct position in ', attempts, 'attempts:', counters);
      smallestAttemptsCounters = attempts;  
      // console.log({pressedButtons, counters, buttons:machine.buttons})
      return attempts; 
    }

    for(let i=0; i<machine.buttons.length; i++) {
      const button = machine.buttons[i];
      const remainingPossiblePresses = machine.maxPresses[i]-pressedButtons[i];
      for (let j=0; j<remainingPossiblePresses; j++) {
        // button i was pressed, update counters at the wired positions
        const updatedCounters = [...counters];
        button.forEach(wire=>updatedCounters[wire]++);

        const countersTooHigh = updatedCounters.reduce((prev:boolean, _cur:number, i:number) => prev || (updatedCounters[i] > goal[i]), false);
        if (countersTooHigh) {
          //console.log('too high', counters, pressedButtons, i)
          break; // no need to recurse, already overshot goal
        }

        const newPressedButtons = [...pressedButtons];
        newPressedButtons[i]++;

        // avoid recalculating known stuff
        const newCacheKey = newPressedButtons.join('-');
        if (pressedCache[newCacheKey]) {
          //console.log('already cached');
          break;
        }
        pressedCache[newCacheKey] = newPressedButtons;
        console.log(pressedCache);
        switchCounters__also_not_scaling(updatedCounters, machine, newPressedButtons, pressedCache);
      }
    }
}

const part1 = (rawInput: string) => {
  return ;
  const input = parseInput(rawInput);
  let total = 0;
  //console.log(input)
  for(let i=0; i<input.length; i++) {
    smallestAttemptsLights = undefined;
    const machine = input[i];
    const offLights = machine.lights.map(light=>false); 
    switchLights(offLights, machine)
    total += smallestAttemptsLights!;
  }

  return total;
};

const part2_not_scaling = (rawInput: string) => {
  const input = parseInput(rawInput);
  console.log('start part 2 with ', input.length, 'machines')
  let total = 0;
  //console.log(input)
  for(let i=0; i<input.length; i++) {
    smallestAttemptsCounters = undefined;
    const machine = input[i];
    const offCounters = machine.joltage.map(light=>0); 
    switchCounters__also_not_scaling(offCounters, machine)
    total += smallestAttemptsCounters!;
    console.log('machine', i,':', smallestAttemptsCounters, '/', total);
  }

  return total;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  console.log('start part 2 with ', input.length, 'machines')
  let total = 0;
  for(let i=0; i<input.length; i++) {
    const machine = input[i];
    const buttons = machine.buttons;
    const goal = machine.joltage;
    let lowestAttempts = 0;
    let buttonsPressed = machine.buttons.map(b=>0);
    console.log(machine)
    for (let b1=0; b1<machine.maxPresses.length; b1++) {
      //lost :(
      // how to test all the combinations? fuuuuck 
      for (let b2=0; b2<machine.maxPresses.length; b2++) {
          buttonsPressed[b] = p;



        for (let p=0; p<=machine.maxPresses[b]; p++) {
          console.log(buttonsPressed)
          const counters = machine.joltage.map(w=>0);
          buttonsPressed.forEach((buttonPressed, buttonIndex)=>{
            const button = buttons[buttonIndex];
            button.forEach(wire=>{
              counters[wire] += buttonPressed;
            })
          }) 
          const countersTooHigh = counters.reduce((prev:boolean, _cur:number, i:number) => prev || (counters[i] > goal[i]), false);

          if (countersTooHigh) {
            //console.log('too high', counters, pressedButtons, i)
            break; // already overshot goal
          }

          // not too high, what next?
          const countersCorrect = counters.reduce((prev:boolean, _cur:number, i:number) => prev && counters[i] === goal[i], true);
          if (countersCorrect) {
            const neededPresses = buttonsPressed.reduce((prev,cur)=>prev+cur, 0);
            if (!lowestAttempts) {
              lowestAttempts = neededPresses;
            } else if (neededPresses < lowestAttempts) {
              lowestAttempts = neededPresses;
            }
            
            break; 
          }
        }
      }
    }

    total += lowestAttempts;
  }

  return total;
};

run({
  part1: {
    tests: [
//       {
//         input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}`,
//         expected: 2,
//       },
//       {
//         input: `[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}`,
//         expected: 3,
//       },
//       {
//         input: `[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
//         expected: 2,
//       },
//       {
//         input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
// [...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
// [.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
//         expected: 7,
//       },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}`,
        expected: 10,
      },
//       {
//         input: `[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}`,
//         expected: 12,
//       },
//       {
//         input: `[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
//         expected: 11,
//       },
//       {
//         input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
// [...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
// [.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
//         expected: 33,
//       },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
