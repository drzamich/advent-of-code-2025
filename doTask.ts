//@ts-ignore
import { readFileSync } from "node:fs";

export const doTask = (dayNumber: number, solve: (data: string) => number) => {
  const smallTestFile = readFileSync(`test${dayNumber}_small.txt`, "utf8");
  const bigTestFile = readFileSync(`test${dayNumber}.txt`, "utf8");
  const [bigTestData, bigTestExpecString] = bigTestFile.split("\n\n");
  const [smallTestData, smallTestExpectString] = smallTestFile.split("\n\n");
  const bigTestExpect = Number(bigTestExpecString);
  const smallTestExpect = Number(smallTestExpectString);
  const useSmallTest = smallTestData && smallTestExpect;
  let testData = useSmallTest ? smallTestData : bigTestData;
  const expect = useSmallTest ? smallTestExpect : bigTestExpect;

  const testResult = solve(testData);
  const solvedTest = expect === testResult;
  if (solvedTest) {
    console.log(`${useSmallTest ? "Small" : "Big"} test correct!`);
  } else {
    console.log(`${useSmallTest ? "Small" : "Big"} test wrong!`);
    console.log("Expected: ", expect);
    console.log("Actual: ", testResult);
    return;
  }
  if (solvedTest && useSmallTest) {
    const bigTestResult = solve(bigTestData);
    const solved = bigTestExpect === bigTestResult;
    if (solved) {
      console.log("Big test correct!");
    } else {
      console.log("Big test wrong!");
      console.log("Expected: ", bigTestExpect);
      console.log("Actual: ", bigTestResult);
      return;
    }
  }

  console.log("Final answer:");
  const start = Date.now();
  const prodData = readFileSync(`input${dayNumber}.txt`, "utf8");
  console.log(solve(prodData));
  console.log("time: ", Date.now() - start, " ms");
};
