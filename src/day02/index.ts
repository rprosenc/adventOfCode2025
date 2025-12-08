import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split(',').map(r=>r.split('-').map(s=>parseInt(s, 10))) as number[][];


const findInvalidIds1 = (first:number, last:number) => {
  const invalidIds = [];
  // console.log({first, last})
  for(let i=first; i<=last; i++) {
    const id = `${i}`;
    if (id.length % 2 === 1) continue;
    
    if (id.substring(0,id.length/2) === id.substring(id.length/2)) {
      // console.log(id, id.substring(0,id.length/2), id.substring(id.length/2))
      //console.log(i);
      invalidIds.push(i)
    }
  }

  return invalidIds;
}

const splitIntoParts = (input:string, noParts:number) => {
  const length = input.length / noParts;
  if (length !== Math.floor(length)) {
    return [];
  }

  const parts = [];
  for (let i = 0; i < noParts; i++) {
    parts.push(input.substring(i*length, (i+1)*length))
  }

  return parts;

}

const findInvalidIds2 = (first:number, last:number) => {
  const invalidIds = [];
  for(let i=first; i<=last; i++) {
    const id = `${i}`;

    for(let j=2; j<=id.length; j++) {
      let idIsValid = false;
      const parts = splitIntoParts(id, j);
      if (parts.length === 0) continue;
      for(let k=1; k<parts.length; k++) {
        if (parts[k-1] !== parts[k]) {
          idIsValid = true;
          break;
        }
      }
      if (!idIsValid) {
        invalidIds.push(i);
        break;
      }
    }  
  }
  return invalidIds;
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const invalidIds = input.map(range=>findInvalidIds1(range[0], range[1])).flat()
  return invalidIds.reduce((prev, curr)=>prev+curr,0);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const invalidIds = input.map(range=>findInvalidIds2(range[0], range[1])).flat()
  return invalidIds.reduce((prev, curr)=>prev+curr,0);
};

run({
  part1: {
    tests: [
      // {
      //   input: `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
      //   expected: 1227775554,
      // },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `565653-565659`,
        expected: 565656,
      },
      {
        input: `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
        expected: 4174379265,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
