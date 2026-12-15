const { log } = require("console");
const fs = require("fs");
function main() {
  const input = fs.readFileSync("./day2/input.txt", "utf-8");
  console.log(input);

  part1(input);
  part2(input);
}

function part1(input) {
  const vals = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  let ans = 0;
  let currPos = "r";
  for (dest of input) {
    let temp = vals[dest] - vals[currPos];
    if (temp <= 0) {
      temp += 6;
    }
    ans += temp;
    currPos = dest;
  }
  console.log(ans);
  return ans;
}

function part2(input) {
  const vals = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  const freq = new Map();
  for (const inst of input) {
    let temp = freq.has(inst) ? freq.get(inst) : 0;
    temp += 1;
    freq.set(inst, temp);
  }

  let i = 0;
  let ans = 0;
  let currPos = "r";

  while (i < input.length) {
    let maxInst = "";
    let maxVal = 0;

    for (const dest of "roygbv") {
      if (!freq.has(dest) || freq.get(dest) <= 0) continue;

      let temp = vals[dest] - vals[currPos];
      if (temp <= 0) {
        temp += 6;
      }
      if (temp > maxVal) {
        maxVal = temp;
        maxInst = dest;
      }
    }
    freq.set(maxInst, freq.get(maxInst) - 1);
    currPos = maxInst;
    ans += maxVal;
    i++;
  }
  console.log(ans);
}
main();
