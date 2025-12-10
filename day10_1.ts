import { doTask } from "./doTask";

const apply = (state: number[], button: number[]) => {
  const copy = [...state];
  button.forEach((ind) => {
    copy[ind] = copy[ind] ? 0 : 1;
  });
  return copy;
};

const isFinalState = (state, finalState) => {
  return state.every((el, index) => {
    return el === finalState[index];
  });
};

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => {
    const finalState =
      row
        .match(/\[(.+)\]/)?.[1]
        .split("")
        .map((el) => (el === "." ? 0 : 1)) ?? [];

    const buttons = [...row.matchAll(/\(([0-9,]+)\)/g)].map((e) =>
      e[1].split(",").map(Number)
    );

    return { finalState, buttons };
  });

  rows.forEach(({ finalState, buttons }) => {
    const initialState = finalState.map((e) => 0);
    console.log(apply(initialState, buttons[0]));
  });

  return 0;
};

const wrongs = [];

doTask(10, solve, "\n\n", wrongs);
