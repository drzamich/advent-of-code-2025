import { readFileSync } from "node:fs";

const EXPECTED_TEST = FILLME;

const solve = (data) => {
  return X;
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
