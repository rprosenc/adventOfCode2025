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
    for (let j=i+1; j<input.length; j++) {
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

const print = (input:number[][], a:number[], b:number[]) => {
  const buffer = [];
  const maxX = input.reduce((prev,cur,i)=>cur[0] > prev ? cur[0] : prev, 0);
  const maxY = input.reduce((prev,cur,i)=>cur[1] > prev ? cur[1] : prev, 0);
  const yy = [a[0],b[0]];
  yy.sort((a,b)=>a-b);

  const xx = [a[1],b[1]];
  xx.sort((a,b)=>a-b);
  
  for (let y=0; y<=maxY; y++) {
    const line:string[] = [`${y} `];
    for (let x=0; x<=maxX; x++) {
      let c = '.'; //(x>=xx[0] && x<=xx[1] && y>=yy[0] && y<=yy[1]) ? 'o' : '.';
      if (input.find(p=>p[1]===y && p[0]===x)) {
        c = '#'
      }
      line.push(c);
    }
    buffer.push(line.join(''));
  }

  buffer.push(`a: ${a}, b: ${b}`)
  console.log(buffer.join('\n'),)

}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const inputByY = structuredClone(input);
  inputByY.sort((a,b) => a[1]-b[1]);

  const inputByX = structuredClone(input);
  inputByX.sort((a,b) => a[0]-b[0]);


  // make a list of all lines
  const horizontalLines:Record<string,number[]> = getLines(input, 1);
  const verticalLines:Record<string,number[]> = getLines(input, 0);
    
  // for every possible rectangle, check if it does not cross OVER any lines
  const maxRectangle = {
    i:0, j:0, area:0
  }

  for (let i=0; i<input.length; i++) {
    for (let j=i+1; j<input.length; j++) {
      const a = input[i], b=input[j];
      // rectangle goes from a[0]/a[1] to b[0]/b[1]

      // check against lines
      const yy = [a[1], b[1]]; // both y coordinates
      yy.sort((a,b)=>a-b);
      const xx = [a[0], b[0]];  // both x coordinates
      xx.sort((a,b)=>a-b);

      let crossingLine = false;
      const betweenY = inputByY.filter((p)=>yy[0]<p[1] && yy[1]>p[1]);
      const betweenX = inputByY.filter((p)=>xx[0]<p[0] && xx[1]>p[0]);
      for (let yIndex = 0; yIndex < betweenY.length; yIndex++) {
        const y = betweenY[yIndex][1];
        if (horizontalLines[y] !== undefined) {
          const line = horizontalLines[y];
          // both x coordinates of the rectangle must be either smaller than the lines smaller x, or greater than the lines greater x
          if ((xx[0]<line[0] && xx[1]<line[1]) || (xx[0]>line[0] && xx[1]>line[1])) {
            continue;            
          }

          // otherwise, the horizontal line is crossing a vertical side, or container within the rectangle
          crossingLine = true;
          break;
        }
      }
    
      if (!crossingLine) {
        for (let xIndex = 0; xIndex < betweenX.length; xIndex++) {
          const x = betweenX[xIndex][0];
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
        // if (area===24 || area===40) {
        //   print(input, a,b)

        // }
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
