import { readFileSync } from "node:fs";

const testData = readFileSync("test4.txt", "utf8");
const EXPECTED_TEST = X;

const solve = (data) => {
  let sum = 0;

  return sum;
};

const solvedTest = solve(testData);
if (EXPECTED_TEST !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", EXPECTED_TEST);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  const start = Date.now();
  const prodData = readFileSync("input4.txt", "utf8");
  console.log(solve(prodData));
  console.log("time: ", Date.now() - start, " ms");
}
