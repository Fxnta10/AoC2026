const fs = require("fs");

function main() {
  const input = fs
    .readFileSync("./day4/input.txt", "utf-8")
    .trim()
    .split(/\r?\n/);
  part1(input);
  part2(input);
}

function part1(input) {
  let ans = 0;
  //console.log(input);
  const isPossible = (len, barcode) => {
    let subStr = barcode.substring(0, len).split("");
    let i = 0; // ptr to substr
    let j = len; // ptr to barcode

    while (j < barcode.length) {
      if (subStr[i % len] === "?") {
        subStr[i % len] = barcode[j];
      } else if (barcode[j] !== "?" && subStr[i % len] !== barcode[j]) {
        return false;
      }

      i++;
      j++;
    }

    return true;
  };

  for (const barcode of input) {
    for (let i = 1; i <= barcode.length; i++) {
      if (isPossible(i, barcode)) {
        ans += i;
        break;
      }
    }
  }

  console.log(ans);
}

function part2(input) {
  const formattedInput = input.join("");
  //console.log(formattedInput);
  let ans = 0;
  const isPossible = (len, barcode) => {
    let subStr = barcode.substring(0, len).split("");
    let i = 0; // ptr to substr
    let j = len; // ptr to barcode

    while (j < barcode.length) {
      if (subStr[i % len] === "?") {
        subStr[i % len] = barcode[j];
      } else if (barcode[j] !== "?" && subStr[i % len] !== barcode[j]) {
        return false;
      }

      i++;
      j++;
    }

    return true;
  };

  for (let i = 1; i <= formattedInput.length; i++) {
    if (isPossible(i, formattedInput)) {
      ans += i;
      break;
    }
  }

  console.log(ans);
}

main();
