import { doTask } from "./doTask";

const solve = (data: string) => {
  const map: Record<string, string[]> = data.split("\n").reduce((map, row) => {
    const [start, outs] = row.split(": ");
    return {
      ...map,
      [start]: outs.split(" "),
    };
  }, {});

  // console.log(map);

  // Data could take the connection from you to bbb, then from bbb to ddd, then from ddd to ggg, then from ggg to out.
  // Data could take the connection to bbb, then to eee, then to out.
  // Data could go to ccc, then ddd, then ggg, then out.
  // Data could go to ccc, then eee, then out.
  // Data could go to ccc, then fff, then out.

  const nodeCache: Record<string, number> = {};

  const paths: string[] = [];

  const OBLIG_1 = "dac";
  const OBLIG_2 = "fft";
  const START = "svr";

  const pathCache: Record<string, number> = {};

  const calculate = (node: string, visited: string[]) => {
    console.log("at node", node);

    if (nodeCache[node]) {
      console.log("early cache return", nodeCache[node]);

      return nodeCache[node];
    }
    const outs = map[node];
    let total = 0;

    for (const out of outs) {
      if (visited.includes(out)) {
        console.log("node already visited");

        continue;
      }

      if (
        out === "out" &&
        visited.includes(OBLIG_1) &&
        visited.includes(OBLIG_2)
      ) {
        console.log("GOT OUT!");
        const path = [...visited, out];
        const str = JSON.stringify(path);
        if (!pathCache[str]) {
          total++;
          pathCache[str] = 1;
        }
        continue;
      } else if (out === "out") {
        console.log("out but path wrong");

        continue;
      } else if (nodeCache[out]) {
        console.log("node is", node);

        console.log("get cache from", out, nodeCache[out]);

        total = nodeCache[out];
      } else {
        total += calculate(out, [...visited, out]);
      }
      nodeCache[node] = total;
    }
    return total;
  };

  return calculate(START, [START]);

  // const filtered = paths.filter(
  //   (path) => path.includes("dac") && path.includes("fft")
  // );

  // console.log(filtered);

  // return filtered.length;
};

const wrongs = [];

doTask(11, solve, "\n\n", wrongs);
