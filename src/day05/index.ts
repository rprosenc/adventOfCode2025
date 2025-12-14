import run from "aocrunner";

const parseInput = (rawInput: string) => {
  
  const [ranges, ids] = rawInput.split('\n\n')

  const data = {
    ranges: ranges.split('\n').map(r=>r.split('-').map(n=>Number(n))),
    ids: ids.split('\n').map(n=>Number(n))
  }
  data.ranges.forEach(r=> r.sort((a,b)=>a-b));
  data.ranges.sort((a,b)=> a[0]-b[0]);
  data.ranges = compress(data.ranges);
  data.ids.sort((a,b)=>a-b);

  return data;
};

const part1 = (rawInput: string) => {
  // sort ranges, sort IDs
  const input = parseInput(rawInput);

  // iterate over IDs, for each ID find the first matching range, remember position,
  let currentRange = 0;
  let freshIds = [];
  for(let i=0; i<input.ids.length; i++) {
    const id = input.ids[i];
    // console.log({id, currentRange});
    // find range
    while(id > input.ranges[currentRange][1]) {
      if (currentRange >= input.ranges.length-1) {
        break;
      }
      currentRange++;
    }
    // console.log({currentRange:input.ranges[currentRange]});

    while(id < input.ranges[currentRange][0]) {
      if (currentRange === 0) {
        break;
      }
      currentRange--;
    }
    // console.log({currentRange:input.ranges[currentRange]});
    
    const min = input.ranges[currentRange][0];
    const max = input.ranges[currentRange][1];
    if (id >= min && id <= max ) {
      freshIds.push(id);
      continue;
    }

    // next ID (bigger than previous!), start from previous range, search for the first matching, repeat
  }
  
  return freshIds.length
};

// compresses (already sorted!) ranges
const compress = (ranges:number[][]) => {
  const compressed = [ranges[0]];
  for (let i=1; i<ranges.length; i++) {
    const prev = compressed[compressed.length-1];
    const curr = ranges[i];

    //if curr is included in prev, skip
    if (prev[0]<= curr[0] && prev[1] >= curr[1]) {
      continue;
    }

    // prev overlaps partially with curr
    if (prev[1]>=curr[0]) { 
      prev[1] = curr[1]; // compress curr into prev
      continue;
    }

    // no overlap, just add curr to the list
    compressed.push(curr);
  }

  return compressed;
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  // console.log(
  //   {
  //     ranges: input.ranges,
  //     compressed: compress(input.ranges),
  //     lengths: input.ranges.map(r=>1 + (r[1]-r[0]))
  //   }
  // )

  return input.ranges.map(r=>1 + (r[1]-r[0])).reduce((prev,cur)=>cur+prev, 0);
};

run({
  part1: {
    tests: [
      {
        input: `3-5
10-14
16-20
12-18

1
5
8
11
17
32`,
        expected: 3,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `3-5
10-14
16-20
18-12

1
5
8
11
17
32`,
        expected: 14,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
