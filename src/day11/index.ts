import run from "aocrunner";

type Input = Record<string,string[]>;

  const YOU = 'you';

  const DAC = 'dac';
  const FFT = 'fft';
  const SVR = 'svr';

  const OUT = 'out';

const parseInput = (rawInput: string) => {
  const list = rawInput.split('\n').map(line=>line.split(': '));
  const result:Input = {};
  list.forEach(device=>{
    const references = device[1].split(' ')
    references.sort((a,b) => (a===FFT || a===DAC) ? -1 : 1)
    result[device[0]] = references;
  });

  return result;
};

const invertTree = (input:Input) => {
  const invertedTree:Input = {};
  Object.keys(input).forEach((parent)=>{
    const children = input[parent];
    children.forEach(child=>{
      if (!invertedTree[child]) {
        invertedTree[child] = [];
      }

      invertedTree[child].push(parent);
    })    
  })

  return invertedTree;
}

const recurseDown = (
  device:string, 
  path:string[], 
  input:Input, 
  out:string, 
  // allPaths:string[],
  numberOfPaths?:Record<string,number>, 
  prune?:Set<string>, 
) => {
  // console.log(`Recursion`, out, device, path);
  if (!prune) {
    prune = new Set();
  }
  if (!numberOfPaths) {
    numberOfPaths = {};
  }
  if (numberOfPaths[device] === undefined) {
    numberOfPaths[device] = 0;
  }

  if (path.includes(device)) {
    console.error('circle!', path)
    return 0; // no circles!
  }
  path.push(device);

  // either part path, or final exit
  if (device === out) {
    numberOfPaths[device] += 1;
    //console.log(`found ${out}`, path.join('-'));

    return numberOfPaths[device];
  }


  if (!input[device]) {
    //console.log(`!input["${device}"]`);
    prune.add(device);
    return 0;
  }

  if (input[device].length < 1) {
    console.log(`input["${device}"].length < 1`);
    return 0;
  }

  let couldRecurse = false;
  let pathsToEnd:number = 0;
  //console.log('look into children', input[device])
  input[device].forEach(d=> {
    // console.log(allPaths.length + '/' + path.length, path.join('-'), {out})
    if (prune.has(d)) {
      //console.log('pruned', d,'in', prune)
      return;
    }
    couldRecurse = true;

    if (numberOfPaths[d]>0) {
      //console.log('use cached',d,'in numberOfPaths:',numberOfPaths[d])
      pathsToEnd += numberOfPaths[d];
      return;
    }
    //console.log('recurse into ',d )
    pathsToEnd += recurseDown(d, [...path], input, out, numberOfPaths, prune);
  })

  if (couldRecurse) {
    numberOfPaths[device] += pathsToEnd;
    //console.log(numberOfPaths);
  } else {
    prune.add(device);
    //throw new Error();
  }

  //console.log({numberOfPaths})

  // after recursing to all children
  // console.log('end of ', device);

  return numberOfPaths[device];
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const allPaths:number = recurseDown(YOU, [], input, OUT);

  return allPaths;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  
  const paths_Srv_Fft = recurseDown(SVR, [], input, FFT)
  const paths_Fft_Dac = recurseDown(FFT, [], input, DAC);
  const paths_Dac_Out = recurseDown(DAC, [], input, OUT);

  const paths_Srv_Dac = recurseDown(SVR, [], input, DAC);
  const paths_Dac_Fft = recurseDown(DAC, [], input, FFT);
  const paths_Fft_Out = recurseDown(FFT, [], input, OUT);

  return (paths_Srv_Fft*paths_Fft_Dac*paths_Dac_Out) + (paths_Srv_Dac*paths_Dac_Fft*paths_Fft_Out);
};

run({
  part1: {
    tests: [
      {
        input: `aaa: you bbb
you: out
bbb: eee
`,
        expected: 1,
      },
      {
        input: `aaa: you bbb
you: bbb
bbb: out
`,
        expected: 1,
      },
      {
        input: `aaa: you bbb
you: bbb
bbb: ccc ddd
ccc: out
ddd: out
`,
        expected: 2,
      },
      {
        input: `aaa: you hhh
you: bbb ccc
bbb: ddd eee
ccc: ddd eee fff
ddd: ggg
eee: out
fff: out
ggg: out
hhh: ccc fff iii
iii: out
`,
        expected: 5,
      },
      {
        input: `aaa: you hhh
you: bbb ccc
bbb: ddd eee
ccc: ddd eee fff
ddd: ggg
eee: out
fff: out
ggg: out
hhh: ccc fff iii
iii: out
`,
        expected: 5,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `svr: aaa bbb
aaa: fft
fft: ccc
bbb: tty
tty: ccc
ccc: ddd eee
ddd: hub
hub: fff
eee: dac
dac: fff
fff: ggg hhh
ggg: out
hhh: out
`,
        expected: 2,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
