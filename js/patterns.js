// let n = 5; // number of rows and columns
// let pattern = "";

// for (let i = 0; i < n; i++) {
//   for (let j = 0; j < n; j++) {
//     pattern += "* ";
//   }
//   pattern += "\n";
// }

// console.log(pattern);
// let n = 10;
// let pattern = "";

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     pattern += "* ";
//   }
//   pattern += "\n";
// }

// console.log(pattern);

// *       *
// * *   * *
// *   *   *
// *       *
// *       *

// // betterM.js
// const n = 5; // height of M
// const space = "  "; // <-- add double space for better alignment

// for (let i = 0; i < n; i++) {
//   for (let j = 0; j < n; j++) {

//     if (j === 0 || j === n - 1) {
//       process.stdout.write("*" + space);
//     } 
//     else if (i === j && j < n / 2) {
//       process.stdout.write("*" + space);
//     } 
//     else if (i + j === n - 1 && j > n / 2) {
//       process.stdout.write("*" + space);
//     } 
//     else {
//       process.stdout.write(" " + space);
//     }
//   }
//   console.log();
// }


// // tPattern.js
// const n = 5; // height of the T

// for (let i = 0; i < n; i++) {
//   for (let j = 0; j < n; j++) {
    
//     // Top horizontal bar of T
//     if (i === 0) {
//       process.stdout.write("*");
//       process.stdout.write(" ");
//     } 
//     // Vertical line in the middle
//     else if (j === Math.floor(n / 2)) {
//       process.stdout.write("*");
//     } 
//     else {
//       process.stdout.write("  ");
//     }
//   }
//   process.stdout.write("\n"); // go to next line
// }


// const n = 5;

// for(i = 1; i<=n; i++) {
//   for(j = 1; j<=i; j++) {
//     process.stdout.write(`${j}`);
//     process.stdout.write(" ");
//   }
//   console.log();
// }
    
// binaryPattern.js
const n = 5; // number of rows

for (let i = 1; i <= n; i++) {

  for (let j = 1; j <= i; j++) {
    if ((i + j) % 2 === 0) {
      process.stdout.write("0 ");
    } else {
      process.stdout.write("1 ");
    }
  }
  console.log();
}

     