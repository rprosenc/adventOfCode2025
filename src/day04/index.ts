import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>l.split(''));


type Wall = string[][];
interface WallAccess {
  wall: Wall;
  accessed: number;
}

const getAccessible:(wall:Wall)=>WallAccess = (wall) => {
  const result = {
    wall: structuredClone(wall),
    accessed: 0
  }

  const mask = [
    [-1,-1],[0,-1],[1,-1], 
    [-1, 0],       [1, 0], 
    [-1, 1],[0, 1],[1, 1], 
  ]

  for (let i=0; i<wall.length; i++) {
    for (let j=0; j<wall[i].length; j++) {
      if (wall[i][j] !== '@') {
        continue;
      }
      let rolls = 0;
      for (let k = 0; k<mask.length; k++) {
        const dy = mask[k][0];
        const dx = mask[k][1];
        const y = i+dy;
        const x = j+dx;
        if (x<0 || x>= wall[i].length || y<0 || y>=wall.length) {
          continue;
        }
        if (wall[i+dy][j+dx] === '@') {
          rolls++;
        }
      }
      if (rolls < 4) {
          result.wall[i][j] = 'x';
          result.accessed++;
      }
    }
  }

  return result;
}


const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let accessible = getAccessible(input);

  // console.log(accessible.wall.map(l=>l.join('')).join('\n'));

  return accessible.accessed;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let accessible = getAccessible(input);

  let removed = accessible.accessed;
  while(accessible.accessed) {
    accessible = getAccessible(accessible.wall);
    removed += accessible.accessed;
  }

  // console.log(accessible.wall.map(l=>l.join('')).join('\n'));

  return removed;

};

run({
  part1: {
    tests: [
      {
        input: `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`,
        expected: 13,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`,
        expected: 43,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
