const fs = require("fs");

function main() {
  const input = fs.readFileSync("./day1/input.txt", "utf-8");
  //console.log(input);

  part1(input);
  part2(input);
}
function part1(input) {
  const freq = new Map();
  const nums = input.split("\n");
  for (const num of nums) {
    let val = freq.has(num) ? freq.get(num) : 0;
    val += 1;
    freq.set(num, val);
  }

  const sorted = [...freq].sort((a, b) => b[1] - a[1]);
  let ans = sorted[0][0] * sorted[1][0] * sorted[2][0];
  console.log(ans);
}
function part2(input) {
  const freq = new Map();
  const nums = input.split("\n");
  for (const num of nums) {
    let val = freq.has(num) ? freq.get(num) : 0;
    val += 1;
    freq.set(num, val);
  }

  const sorted = [...freq].sort((a, b) => a[1] - b[1]);
  let ans = sorted[0][0] * sorted[1][0] * sorted[2][0];
  console.log(ans);
}

main();
