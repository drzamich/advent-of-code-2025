import { readFileSync } from "node:fs";

const data = readFileSync("input2.txt", "utf8");
// const data = readFileSync("test2.txt", "utf8");

const ranges = data.split(",");

const isDouble = (val) => {
  const len = val.length;
  for (let div = 1; div < len; div++) {
    if (len % div === 0) {
      const part = val.slice(0, div);
      const repeated = part.repeat(len / div);
      if (val === repeated) {
        return true;
      }
    }
  }
  return false;
};

let sum = 0;

for (const range of ranges) {
  const [start, end] = range.split("-");
  for (let i = Number(start); i <= end; i++) {
    if (isDouble(i.toString())) {
      sum += Number(i);
    }
  }
}

console.log(sum);
