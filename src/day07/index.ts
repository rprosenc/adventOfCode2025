import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>l.split(''));

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const beams = new Set([input[0].indexOf('S')]);
  let splitted = 0;


  for(let i=1; i<input.length; i++) {
    for (let j=0; j<input[i].length; j++) {
      if (input[i][j] === '^' && beams.has(j)) {
        beams.delete(j);
        splitted++;
        if (j > 0) {
          beams.add(j-1);
        }
        if (j < input[i].length-1) {
          beams.add(j+1);
        }
      }
    }
  }

  return splitted;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const firstBeam = input[0].indexOf('S')
  const beams = new Set([firstBeam]);

  const timelines:Record<string,number> = { };
  timelines[firstBeam] = 1;
  let splitted = 0;

  for(let i=1; i<input.length; i++) {
    for (let j=0; j<input[i].length; j++) {
      if (input[i][j] === '^' && beams.has(j)) {
        beams.delete(j);
        splitted++;
        if (j > 0) {
          beams.add(j-1);
          if (!timelines[j-1]) {
            timelines[j-1] = 0;
          }
          timelines[j-1] += timelines[j];
        }
        if (j < input[i].length-1) {
          beams.add(j+1);
          if (!timelines[j+1]) {
            timelines[j+1] = 0;
          }
          timelines[j+1] += timelines[j];
        }
        delete timelines[j];
      }
    }
  }
  // console.log(timelines);

  return Object.keys(timelines).map(k=>timelines[k]).reduce((prev,cur)=>prev+cur, 0);
};

run({
  part1: {
    tests: [
      {
        input: `.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`,
        expected: 21,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`,
        expected: 40,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
