import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>l.split(',').map(n=>Number(n)));


const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  input.sort((a,b)=> {
    if (a[0] === b[0]) {
      return a[1]-b[1]
    }
    return a[0]-b[0]
  });

  const maxRectangle = {
    i:0, j:0, area:0
  }

  for (let i=0; i<input.length; i++) {
    for (let j=0; j<input.length; j++) {
      if (i===j) continue;

      const a = input[i], b=input[j];
      const area = (Math.abs(a[0]-b[0])+1) * (Math.abs(a[1]-b[1])+1);
      //console.log({i:input[i],j:input[j],area})

      if (area > maxRectangle.area) {
        maxRectangle.i = i;
        maxRectangle.j = j;
        maxRectangle.area = area;
      }
    }
  }
  //console.log(maxRectangle)

  return maxRectangle.area;
};

/**
 * 
 * @param input 
 * @param component 0|1 0 means Y, 1 means X
 */
const getLines = (input:number[][], component:0|1) => {
  // refactored code, there was handling for x and y, now it can be the other way around if component == 1
  const inputByY = structuredClone(input);
  inputByY.sort((a,b) => a[component]-b[component]);
  const yIndex:Record<string,number[]> = {};
  const horizontalLines:Record<string,number[]> = {};
  for (let i=0; i<inputByY.length; i++) {
    const y = inputByY[i][component];
    const x = inputByY[i][1-component];
    if (yIndex[y] === undefined) {
      yIndex[y] = [x];
    } else {
      yIndex[y].push(x);
      // got second x coordinate
      horizontalLines[y] = yIndex[y];
      horizontalLines[y].sort();
    }
  }

  return horizontalLines;
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  // make a list of all lines
  const horizontalLines:Record<string,number[]> = getLines(input, 0);
  const verticalLines:Record<string,number[]> = getLines(input, 1);
    
  // for every possible rectangle, check if it does not cross OVER any lines
  const maxRectangle = {
    i:0, j:0, area:0
  }

  for (let i=0; i<input.length; i++) {
    for (let j=0; j<input.length; j++) {
      if (i===j) continue;

      const a = input[i], b=input[j];
      // rectangle goes from a[0]/a[1] to b[0]/b[1]

      // check against lines
      const yy = [a[0], b[0]]; // both y coordinates
      yy.sort();
      const xx = [a[1], b[1]];  // both x coordinates
      xx.sort();

      let crossingLine = false;
      for (let y = yy[0]+1; y < yy[1]; y++) {
        if (horizontalLines[y] !== undefined) {
          const line = horizontalLines[y];
          // both x coordinates of the rectangle must be either smaller than the lines smaller x, or greater than the lines greater x
          if ((xx[0]<line[0] && xx[1]<line[0]) || (xx[0]>line[0] && xx[1]>line[1])) {
            continue;            
          }

          // otherwise, the horizontal line is crossing a vertical side, or container within the rectangle
          crossingLine = true;
          break;
        }
      }
      if (!crossingLine) {
        for (let x = xx[0]+1; x < xx[1]; x++) {
          if (verticalLines[x] !== undefined) {
            const line = verticalLines[x];
            // both y coordinates of the rectangle must be either smaller than the lines smaller y, or greater than the lines greater y
            if ((yy[0]<line[0] && yy[1]<line[0]) || (yy[0]>line[0] && yy[1]>line[1])) {
              continue;            
            }

            // otherwise, the horizontal line is crossing a vertical side, or container within the rectangle
            crossingLine = true;
            break;
          }
        }
      }

      
      if (!crossingLine) {
        const area = (Math.abs(a[0]-b[0])+1) * (Math.abs(a[1]-b[1])+1);
        if (area > maxRectangle.area) {
          maxRectangle.i = i;
          maxRectangle.j = j;
          maxRectangle.area = area;
        }
      }
    }
  }

  return maxRectangle.area;
};

run({
  part1: {
    tests: [
      {
        input: `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`,
        expected: 50,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`,
        expected: 24,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
