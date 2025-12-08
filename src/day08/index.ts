import run from "aocrunner";

interface Vec {
  x: number;
  y: number;
  z: number;
  
}

interface Jbox extends Vec {
  id: number;
}

interface Connection {
  a: number;
  b: number;
  d: number
}

type Circuit = Set<number>;

const sqr = (a:number) => a*a;

const parseInput = (rawInput: string) => rawInput.split('\n').map((c,i)=>{
  const [x,y,z] = c.split(',').map(n=>Number(n));
  return {
    id: i,
    x,y,z, 
  }
}
);

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const conLimit = 1000;
  const topCircuits = 3;
  const connections:Connection[] = [];

  for(let i=0;i<input.length; i++) {
    for (let j=i+1; j<input.length; j++) {
      const a = input[i], b = input[j];
      const d = Math.sqrt( sqr(a.x-b.x) + sqr(a.y-b.y) + sqr(a.z-b.z) );
      connections.push({
        a: a.id,
        b: b.id,
        d  
      })
    }
  }

  const shortestConnections = connections.sort((a,b)=> a.d-b.d).slice(0, conLimit);

  let circuits:Circuit[] = [];
  shortestConnections.forEach(con => {
    const circuitsUsed:Circuit[] = circuits.filter(circuit=>circuit.has(con.a) || circuit.has(con.b))
    if (circuitsUsed.length === 1) {
      circuitsUsed[0].add(con.a);
      circuitsUsed[0].add(con.b);
    } else if (circuitsUsed.length > 1) {
      const unifiedCircuit:Circuit = new Set([...(circuitsUsed.map(c=>([...c])).flat())])
      unifiedCircuit.add(con.a);
      unifiedCircuit.add(con.b);
      circuitsUsed.forEach((c,i)=>{
        circuits = circuits.filter(c=>!circuitsUsed.includes(c))
      })
      circuits.push(unifiedCircuit)
    } else {
      circuits.push(new Set([con.a, con.b]))
    }
  })

  circuits.sort((a,b) => b.size - a.size);

  const largestCircuits:Circuit[] = circuits.slice(0, topCircuits); 

  const size = largestCircuits.reduce((prev:number, cur:Circuit) => prev * cur.size, 1)
  
  return size;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const connections:Connection[] = [];

  for(let i=0;i<input.length; i++) {
    for (let j=i+1; j<input.length; j++) {
      const a = input[i], b = input[j];
      const d = Math.sqrt( sqr(a.x-b.x) + sqr(a.y-b.y) + sqr(a.z-b.z) );
      connections.push({
        a: a.id,
        b: b.id,
        d  
      })
    }
  }

  connections.sort((a,b)=> a.d-b.d);

  let circuits:Circuit[] = [];
  for (let i=0; i < connections.length; i++) {
    const con = connections[i];    
    const circuitsUsed:Circuit[] = circuits.filter(circuit=>circuit.has(con.a) || circuit.has(con.b))
    if (circuitsUsed.length === 1) {
      circuitsUsed[0].add(con.a);
      circuitsUsed[0].add(con.b);
    } else if (circuitsUsed.length > 1) {
      const unifiedCircuit:Circuit = new Set([...(circuitsUsed.map(c=>([...c])).flat())])
      unifiedCircuit.add(con.a);
      unifiedCircuit.add(con.b);
      circuitsUsed.forEach((c,i)=>{
        circuits = circuits.filter(c=>!circuitsUsed.includes(c))
      })
      circuits.push(unifiedCircuit)
    } else {
      circuits.push(new Set([con.a, con.b]))
    }

    if (circuits.length === 1 && circuits[0].size === input.length) {
      // now, all boxes are in one single big circuit.
      console.log(con, input[con.a], input[con.b]);

      return input[con.a].x * input[con.b].x;
    }
  }

  
  return;
};

run({
  part1: {
    tests: [
//       {
//         input: `162,817,812
// 57,618,57
// 906,360,560
// 592,479,940
// 352,342,300
// 466,668,158
// 542,29,236
// 431,825,988
// 739,650,466
// 52,470,668
// 216,146,977
// 819,987,18
// 117,168,530
// 805,96,715
// 346,949,466
// 970,615,88
// 941,993,340
// 862,61,35
// 984,92,344
// 425,690,689`,
//         expected: 40,
//       },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`,
        expected: 25272,
      }, 
   ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
