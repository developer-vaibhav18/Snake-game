const tt_rows = 14,
  tt_cols = 21;

var lastPressedKey = "ArrowRight";
var foodPos = [Math.trunc(tt_rows / 2), Math.trunc(tt_cols / 2)];
var snakePositions = [[Math.trunc(tt_rows / 2), 0]];
var nonSnakePositions = new Set();
var keysPressed = [];
var terminate = false;
var intervalId;
var validNextStepPossibility = new Map([
  ["ArrowLeft", ["ArrowUp", "ArrowDown"]],
  ["ArrowRight", ["ArrowUp", "ArrowDown"]],
  ["ArrowUp", ["ArrowLeft", "ArrowRight"]],
  ["ArrowDown", ["ArrowLeft", "ArrowRight"]],
]);

function getNewFoodPos() {
  let nonSnakePositionsLength = nonSnakePositions.size;
  let pos = Math.trunc(Math.random() * nonSnakePositionsLength);
  let idx = 0;
  for (const x of nonSnakePositions) {
    if (idx == pos) {
      return [Math.trunc(x / 1000), x % 1000];
    }
    idx++;
  }
  return [
    Math.trunc(Math.random() * tt_rows),
    Math.trunc(Math.random() * tt_cols),
  ];
}

function moveSnake() {
  document.getElementById(
    "score"
  ).innerText = `Score : ${snakePositions.length}`;
  let direction = getDirection();
  let lastHeadPos = snakePositions[0],
    i = 1;
  let newHeadPos = getNewPos(new Array(...lastHeadPos), direction);
  let appendNewUnitToSnake = false;
  if (newHeadPos[0] === foodPos[0] && newHeadPos[1] === foodPos[1]) {
    document.getElementById(
      `${foodPos[0]}-${foodPos[1]}`
    ).style.backgroundColor = "white";
    appendNewUnitToSnake = true;
  }
  let prevUnitPos = lastHeadPos;
  snakePositions[0] = newHeadPos;
  document.getElementById(
    `${newHeadPos[0]}-${newHeadPos[1]}`
  ).style.backgroundColor = "green";
  nonSnakePositions.delete(newHeadPos[0] * 1000 + newHeadPos[1]);
  while (i < snakePositions.length) {
    if (
      snakePositions[i][0] === newHeadPos[0] &&
      snakePositions[i][1] === newHeadPos[1]
    ) {
      alert(`Game over, Your score : ${snakePositions.length}`);
      clearInterval(intervalId);
      return;
    }
    let temp = snakePositions[i];
    snakePositions[i] = prevUnitPos;
    prevUnitPos = temp;
    ++i;
  }
  if (appendNewUnitToSnake) {
    snakePositions.push(prevUnitPos);
    document.getElementById(
      "score"
    ).innerText = `Score : ${snakePositions.length}`;
    foodPos = getNewFoodPos();
  } else {
    document.getElementById(
      `${prevUnitPos[0]}-${prevUnitPos[1]}`
    ).style.backgroundColor = "white";
    nonSnakePositions.add(prevUnitPos[0] * 1000 + prevUnitPos[1]);
  }
  document.getElementById(`${foodPos[0]}-${foodPos[1]}`).style.backgroundColor =
    "black";
}

function getDirection() {
  if (keysPressed.length === 0) {
    return lastPressedKey;
  }
  lastPressedKey = keysPressed[0];
  keysPressed.shift();
  return lastPressedKey;
}

function getNewPos(lastPos, direction) {
  switch (direction) {
    case "ArrowLeft":
      --lastPos[1];
      if (lastPos[1] == -1) {
        lastPos[1] = tt_cols - 1;
      }
      break;
    case "ArrowRight":
      ++lastPos[1];
      if (lastPos[1] == tt_cols) {
        lastPos[1] = 0;
      }
      break;
    case "ArrowUp":
      --lastPos[0];
      if (lastPos[0] == -1) {
        lastPos[0] = tt_rows - 1;
      }
      break;
    case "ArrowDown":
      ++lastPos[0];
      if (lastPos[0] == tt_rows) {
        lastPos[0] = 0;
      }
      break;
  }
  return lastPos;
}

function main() {
  renderTable();
  document.getElementById(`${foodPos[0]}-${foodPos[1]}`).style.backgroundColor =
    "black";
  document.getElementById(
    `${snakePositions[0][0]}-${snakePositions[0][1]}`
  ).style.backgroundColor = "green";
  for (let i = 0; i < tt_rows; ++i) {
    for (let j = 0; j < tt_cols; ++j) {
      if (i == snakePositions[0][0] && j == snakePositions[0][1]) continue;
      nonSnakePositions.add(i * 1000 + j);
    }
  }
  document.addEventListener("keydown", function (event) {
    let lastPressed =
      keysPressed.length === 0
        ? lastPressedKey
        : keysPressed[keysPressed.length - 1];
    if (validNextStepPossibility.get(lastPressed).includes(event.key)) {
      keysPressed.push(event.key);
    }
  });
  intervalId = setInterval(() => {
    moveSnake();
  }, 500);
}

function renderTable() {
  let div = document.getElementById("table-container");
  let table = document.createElement("table");
  table.style.border = "2px solid red";
  div.appendChild(table);
  let tBody = document.createElement("tbody");
  for (let r = 0; r < tt_rows; ++r) {
    let tr = document.createElement("tr");
    for (let c = 0; c < tt_cols; ++c) {
      let tc = document.createElement("td");
      tc.id = `${r}-${c}`;
      tc.style.width = "20px";
      tc.style.height = "20px";
      tr.appendChild(tc);
    }
    tBody.appendChild(tr);
  }
  table.appendChild(tBody);
}

main();
