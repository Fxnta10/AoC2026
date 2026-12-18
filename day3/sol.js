const fs = require("fs");

function main() {
  const input = fs.readFileSync("./day3/input.txt", "utf-8");
  //console.log(input);
  const map = input.split("\n").map((line) => line.split(""));
  console.log(map);
  part1(map);
  part2(map);
}
function part1(map) {
  let m = map.length;
  let n = map[0].length;
  let count = 0;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let i2 = i + 1;
      let j2 = j + 1;
      while (map[i][j] == "#" && i2 < m && j2 < n) {
        if (
          map[i2][j] == map[i][j2] &&
          map[i][j2] == map[i2][j2] &&
          map[i2][j2] == "#"
        ) {
          count += 1;
        }
        i2++;
        j2++;
      }
    }
  }
  console.log(count);
}
function part2(input) {}
main();
