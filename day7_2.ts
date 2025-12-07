import { doTask } from "./doTask.js";

const START = "S";
const SPLIT = "^";
const BEAM = "|";

const process = (startIndex: number, rows: string[][]): number => {
  let beams = Array(rows[0].length).fill("");

  let sum = 0;
  rows.forEach((row, rowIndex) => {
    let nextBeams = [...beams];
    row.forEach((el, colIndex) => {
      if (
        (el === SPLIT && beams[colIndex]) === BEAM ||
        (colIndex === startIndex && rowIndex === 0)
      ) {
        sum++;
        nextBeams[colIndex] = "";
        if (colIndex > 0) {
          nextBeams[colIndex - 1] = BEAM;
        }
        if (colIndex < row.length - 1) {
          nextBeams[colIndex + 1] = BEAM;
        }
      }
    });
    beams = [...nextBeams];
  });

  return sum;
};

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => row.split(""));
  const startIndex = rows[0].findIndex((el) => el === START);

  return process(startIndex, rows.slice(1));
};

const wrongs = [];

doTask(7, solve, "\n\n", wrongs);
