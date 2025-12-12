import { doTask } from "./doTask";

type Shape = number[][];
type Region = number[][];

const buildRegion = (width: number, height: number): number[][] => {
  return Array(height)
    .fill(0)
    .map((e) => Array(width).fill(0));
};

const insertShapeIntoRegion = ({
  region,
  shape,
  x: xInsert,
  y: yInsert,
}: {
  region: Region;
  shape: Shape;
  x: number;
  y: number;
}) => {
  const shapeWidth = shape[0].length;
  const shapeHeight = shape.length;
  const regionHeight = region.length;
  const regionWidth = region[0].length;
  const regionCopy = structuredClone(region);

  if (
    yInsert + shapeHeight > regionHeight ||
    xInsert + shapeWidth > regionWidth
  ) {
    return null;
  }
  for (let y = yInsert; y < yInsert + shapeHeight; y++) {
    for (let x = xInsert; x < xInsert + shapeWidth; x++) {
      const val = shape[y][x];
      const elOnRegion = region[y][x];
      if (elOnRegion === 1) {
        return null;
      }
      regionCopy[y][x] = val;
    }
  }
  return regionCopy;
};

const testRegion = buildRegion(3, 3);

const testShape = [
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];

const inserted = insertShapeIntoRegion({
  region: testRegion,
  shape: testShape,
  x: 0,
  y: 0,
});

const solve = (data: string) => {
  const [regions, ...allShapes] = data.split("\n\n").reverse();

  const shapes = allShapes.reduce((acc, cur) => {
    const rows = cur.split("\n");
    const id = rows[0][0];

    const actShape = rows
      .slice(1)
      .map((el: string) => el.split("").map((e) => (e === "#" ? 1 : 0)));
    return {
      ...acc,
      [id]: actShape,
    };
  }, {});

  const doesFitInRegion = (
    width: number,
    length: number,
    shapeList: number[]
  ) => {
    return false;
  };

  return regions.split("\n").reduce((acc, region) => {
    const [sizes, presentListAll] = region.split(": ");
    const [width, length] = sizes.split("x").map(Number);
    const presentList = presentListAll.split(" ").map(Number);
    if (doesFitInRegion(width, length, presentList)) {
      return acc + 1;
    }
    return acc;
  }, 0);
};

const wrongs = [];

doTask(12, solve, "\n\n\n", wrongs);
