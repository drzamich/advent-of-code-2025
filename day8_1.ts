import { doTask } from "./doTask.js";

type Position = [number, number, number];

const getDistance = (posA: Position, posB: Position) => {
  return Math.sqrt(
    Math.pow(posA[0] - posB[0], 2) +
      Math.pow(posA[1] - posB[1], 2) +
      Math.pow(posA[2] - posB[2], 2)
  );
};

const getId = (pos: Position) => `${pos[0]},${pos[1]},${pos[2]}`;
const getConnectionId = (posA: Position, posB: Position) =>
  getId(posA) + " - " + getId(posB);

const solve = (data: string, maxConnections: number) => {
  const distanceMap = {};
  const distances: number[] = [];

  const rows = data
    .split("\n")
    .map((row) => row.split(","))
    .map((row) => row.map(Number)) as Position[];

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const posA = rows[i];
      const posB = rows[j];
      const distance = getDistance(posA, posB);

      distances.push(distance);

      if (distanceMap[distance]) {
        distanceMap[distance].push(getConnectionId(posA, posB));
      } else {
        distanceMap[distance] = [getConnectionId(posA, posB)];
      }
    }
  }

  const sortedDistances = [...new Set(distances)].sort((a, b) => a - b);

  const idToCircuit: Record<string, number> = {};

  const circuitsLength: Record<number, number> = {};

  let curCircuitID: number = 1;

  let connectionsMade = 0;

  let breakMain = false;
  for (const distance of sortedDistances) {
    if (breakMain) {
      break;
    }
    console.log("distance", distance);
    console.log("pairs with this distance: ", distanceMap[distance]);
    for (const pair of distanceMap[distance]) {
      const [idA, idB] = pair.split(" - ");
      const circuitA = idToCircuit[idA];
      const circuitB = idToCircuit[idB];
      if (!circuitA && !circuitB) {
        console.log("making new connection between", idA, "and", idB);

        idToCircuit[idA] = curCircuitID;
        idToCircuit[idB] = curCircuitID;
        circuitsLength[curCircuitID] = 2;
        curCircuitID++;
        connectionsMade++;
      } else if (circuitA && circuitB && circuitA !== circuitB) {
        console.log(`both ${idA} and ${idB} are in circuits`);
        console.log(
          `merging circuits ${circuitA} (len: ${circuitsLength[circuitA]}) and ${circuitB} (len: ${circuitsLength[circuitB]})`
        );
        for (const id of Object.keys(idToCircuit)) {
          if (idToCircuit[id] === circuitB) {
            idToCircuit[id] = circuitA;
          }
        }
        circuitsLength[circuitA] =
          circuitsLength[circuitA] + circuitsLength[circuitB];
        circuitsLength[circuitB] = 0;
        console.log("length of merged circuit:", circuitsLength[circuitA]);
        connectionsMade++;
      } else if (circuitA && circuitA === circuitB) {
        console.log(`${idA} and ${idB} are already in circuit ${circuitA}`);
      } else if (circuitA && !circuitB) {
        console.log(
          `adding ${idB} to existing circuit ${Number(circuitA)} with ${idA}`
        );
        const circuitId = circuitA;
        circuitsLength[circuitId] = circuitsLength[circuitId] + 1;
        idToCircuit[idB] = circuitId;
        console.log("that circuit now has length", circuitsLength[circuitId]);
        connectionsMade++;
      } else if (circuitB && !circuitA) {
        console.log(
          `adding ${idA} to existing circuit ${Number(circuitB)} with ${idB}`
        );
        const circuitId = circuitB;
        circuitsLength[circuitId] = circuitsLength[circuitId] + 1;
        idToCircuit[idA] = circuitId;
        console.log("that circuit now has length", circuitsLength[circuitId]);
        connectionsMade++;
      } else {
        console.log("WHY AM I HERE");
      }
      console.log(idToCircuit);
      console.log(`connections made: ${connectionsMade}`);

      console.log("--------------");

      if (connectionsMade === maxConnections) {
        breakMain = true;
        break;
      }
    }
  }

  const biggestCircuits = Object.values(circuitsLength).sort((a, b) => b - a);

  console.log("biggestCircuits:", biggestCircuits);
  console.log("top3:", biggestCircuits.slice(0, 3));

  const check = biggestCircuits.reduce((acc, cur) => {
    return acc + ((cur || 1) - 1);
  }, 0);

  if (check !== maxConnections) {
    console.log("ERROR! Wrong number of connections");
    throw "error";
  }

  return biggestCircuits[0] * biggestCircuits[1] * biggestCircuits[2];
};

const wrongs = [193011];

doTask(8, solve, "\n\n", wrongs);
