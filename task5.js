import { readFileSync } from "node:fs";

const EXPECTED_TEST = 3121910778619;

const DIGITS = 12;

const calc = (bank, digs) => {
  if (bank.length === 1) {
    return bank[0];
  }
  if (digs === 1) {
    return Math.max(...bank);
  }
  const cut = bank.slice(0, -1 * digs + 1);
  const max = Math.max(...cut);

  const cands = [];
  const maxIndexes = cut
    .map((x, index) => (x !== max ? "" : index))
    .filter((x) => typeof x === "number");
  console.log(maxIndexes);
  for (const maxIndex of maxIndexes) {
    const restArr = bank.slice(maxIndex + 1);
    const rest = calc(restArr, digs - 1);
    const prob = Number(`${max}${rest}`);
    cands.push(prob);
  }
  const yes = Math.max(...cands);
  return yes;
};

const solve = (data) => {
  let sum = 0;
  const banks = data.split("\n");
  for (const bank of banks) {
    const split = bank.split("").map(Number);
    const jol = calc(split, DIGITS);
    // console.log(jol);
    sum += Number(jol);
  }
  // CODE HERE

  return sum;
};

const prodData = readFileSync("input3.txt", "utf8");
const testData = readFileSync("test3.txt", "utf8");

const solvedTest = solve(testData);
if (EXPECTED_TEST !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", EXPECTED_TEST);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  console.log(solve(prodData));
}
