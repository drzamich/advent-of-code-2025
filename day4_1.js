import { readFileSync } from "node:fs";

const solve = (data) => {
  let sum = 0;

  return sum;
};

const USE_SMALL_TEST = true;
const SMALL_TEXT_EXPECT = 0;
const BIG_TEST_EXPECT = 10;

let testData = readFileSync(
  USE_SMALL_TEST ? "test4_small.txt" : "test4.txt",
  "utf8"
);
const expect = USE_SMALL_TEST ? SMALL_TEXT_EXPECT : BIG_TEST_EXPECT;

const solvedTest = solve(testData);
if (expect !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", expect);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  const start = Date.now();
  const prodData = readFileSync("input4.txt", "utf8");
  console.log(solve(prodData));
  console.log("time: ", Date.now() - start, " ms");
}
