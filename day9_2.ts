import { doTask } from "./doTask";

const getSize = (x1, x2, y1, y2) => {
  return (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
};

type Point = [number, number];
type Line = [Point, Point];

const solve = (data: string) => {
  const rows = data
    .split("\n")
    .map((row) => row.split(",").map(Number)) as Point[];

  const sizeMap = {};

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const [x1, y1] = rows[i];
      const [x2, y2] = rows[j];
      const size = getSize(x1, x2, y1, y2);
      sizeMap[size] = [rows[i], rows[j]];
    }
  }

  const biggestSizes = Object.keys(sizeMap).sort((a, b) => b - a);
  console.log(sizeMap[30]);

  let maxX = 0;
  let maxY = 0;
  let minX = 0;
  let minY = 0;

  const xMap: Record<number, number[]> = {};
  const yMap: Record<number, number[]> = {};

  for (const row of rows) {
    const [x, y] = row;
    minX = Math.min(x, minX);
    maxX = Math.max(x, maxX);
    minY = Math.min(y, minY);
    maxY = Math.max(y, maxY);
    if (xMap[x]) {
      xMap[x].push(y);
    } else {
      xMap[x] = [y];
    }
    if (yMap[y]) {
      yMap[y].push(x);
    } else {
      yMap[y] = [x];
    }
  }

  const linesIntersect = (
    [[x1, y1], [x2, y2]]: Line,
    [[x3, y3], [x4, y4]]: Line
  ) => {
    if (x3 === x4) {
      return x1 < x3 && x2 > x3 && y1 > y3 && y2 < y4;
    } else {
      return x1 > x3 && x1 < x4 && y1 < y3 && y2 > y3;
    }
  };

  const doesLineItersectWithPolygon = (line) => {
    for (let i = 0; i < rows.length; i++) {
      const point1 = rows[i];
      const point2 = rows[(i + 1) % rows.length];
      console.log(point1, point2);

      if (linesIntersect(line, [point1, point2])) {
        console.log("line", line, "intersects with", [point1, point2]);
        return true;
      }
    }
  };

  const isAnyPointInsidePolygon = (lowX, lowY, highX, highY) => {
    for (const [x, y] of rows) {
      const isInsideX = x > lowX && x < highX;
      const isInsideY = x > lowY && y < highY;
      if (isInsideX && isInsideY) {
        return true;
      }
    }
  };

  const isOnTheEdge = (x, y) => {
    const potX = xMap[x];
    const isOnLineWithTwoPointsOnX =
      potX && Math.min(...potX) <= y && Math.max(...potX) >= y;

    const potY = yMap[y];
    const isOnLineWithTwoPointsOnY =
      potY && Math.min(...potY) <= x && Math.max(...potY) >= x;

    return isOnLineWithTwoPointsOnX || isOnLineWithTwoPointsOnY;
  };

  const isInside = (x, y) => {
    // console.log("check", x, y);

    const diffs = [minX - x, maxX - x, minY - y, maxY - y];
    const min = Math.min(...diffs);
    const closestSide = ["left", "right", "bottom", "top"][
      diffs.findIndex((val) => val === min)
    ];
    let intersections = 0;
    if (closestSide === "left") {
      for (let newX = x; newX >= minX; newX--) {
        // console.log("going left. remaining: ", newX - minX);

        if (isOnTheEdge(newX, y)) {
          intersections++;
        }
      }
    }
    if (closestSide === "right") {
      // console.log("going right");

      for (let newX = x; newX <= maxX; newX++) {
        if (isOnTheEdge(newX, y)) {
          intersections++;
        }
      }
    }
    if (closestSide === "bottom") {
      // console.log("going bottom");

      for (let newY = y; newY >= minY; newY--) {
        if (isOnTheEdge(newY, y)) {
          intersections++;
        }
      }
    }
    if (closestSide === "top") {
      // console.log("going top");

      for (let newY = y; newY <= maxY; newY++) {
        if (isOnTheEdge(newY, y)) {
          intersections++;
        }
      }
    }
    const isInside = intersections % 2 === 1;
    return isInside;
  };

  for (const size of biggestSizes) {
    let abort = false;
    const [pointA, pointB] = sizeMap[size];
    const [x1, y1] = pointA;
    const [x2, y2] = pointB;

    if (x1 === x2 || y2 === y1) {
      return size;
    } else {
      const lowX = Math.min(x1, x2);
      const lowY = Math.min(y1, y2);
      const highX = Math.max(x1, x2);
      const highY = Math.max(y1, y2);

      const line1: Line = [
        [lowX, lowY],
        [lowX, highY],
      ];
      const line2: Line = [
        [lowX, lowY],
        [highX, lowY],
      ];
      const line3: Line = [
        [highX, lowY],
        [highX, highY],
      ];
      const line4: Line = [
        [lowX, highY],
        [highX, highY],
      ];

      if (isAnyPointInsidePolygon(lowX, lowY, highX, highY)) {
        continue;
      }

      if (doesLineItersectWithPolygon(line1)) {
        continue;
      }

      if (doesLineItersectWithPolygon(line2)) {
        continue;
      }
      if (doesLineItersectWithPolygon(line3)) {
        continue;
      }
      if (doesLineItersectWithPolygon(line4)) {
        continue;
      }

      return Number(size);

      for (let x = lowX + 1; x < highX; x++) {
        const bottomInside = isInside(x, lowY + 1);
        if (!bottomInside) {
          abort = true;
          break;
        }
        const topInside = isInside(x, highY - 1);
        if (!topInside) {
          abort = true;
          break;
        }
      }

      // console.log("second part");

      if (!abort) {
        for (let y = lowY + 1; y < highY; y++) {
          const leftInside = isInside(lowX + 1, y);
          if (!leftInside) {
            abort = true;
            break;
          }
          // console.log("leftInside:", leftInside);

          const rightInside = isInside(highX - 1, y);
          if (!rightInside) {
            abort = true;
            break;
          }
        }
      }

      if (!abort) {
        return Number(size);
        console.log("valid for pair", pointA, pointB);
        console.log("size: ", size);
      } else {
        console.log("invalid");
      }
    }
  }

  return 0;
};

const wrongs = [4650823975, 4650952673];

// 4650823975 - too high
// 4650952673 -- too high

doTask(9, solve, "\n\n", wrongs);
