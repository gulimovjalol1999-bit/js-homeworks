//1-masala
// function func(arr, r) {
//   let result = [];
//   let minDiff = Infinity;

//   for (let i = 0; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1];
//     let diff = Math.abs(sum - r);

//     if (diff < minDiff) {
//       minDiff = diff;
//       result = [arr[i] + arr[i + 1]];
//     }
//   }
//   return result;
// }

// console.log(func([21, 43, 11, 3, 45, 4, 32, 54], 35));

//2-masala
// function juftArray(arr) {
//   let firstJuft = null;

//   for (let element of arr) {
//     if (element % 2 === 0) {
//       firstJuft = element;
//       break;
//     }
//   }
//   if (firstJuft === null) return arr;
//   return arr.map((num) => (num % 2 === 0 ? num + firstJuft : num));
// }

// console.log(juftArray([1, 4, 5, 2, 33, 1, 8, 22]));

//3-masala
// function lastArray(arr) {
//   let lastJuft = null;

//   for (let element of arr) {
//     if (element % 2 !== 0) {
//       lastJuft = element;

//     }
//   }
//   if (lastJuft === null) return arr;
//   return arr.map((num) => (num % 2 !== 0 ? num + lastJuft : num));
// }

// console.log(lastArray([1, 4, 5, 2, 33, 1, 8, 3]));

//4-masala
// function replace(arr) {
//   let min = Math.min(...arr);
//   let max = Math.max(...arr);

//   let minIndex = arr.indexOf(min);
//   let maxIndex = arr.indexOf(max);

//   [arr[minIndex], arr[maxIndex]] = [arr[maxIndex], arr[minIndex]];
//   return arr;
// }

// console.log(replace([23, 43, 12, 56, 64]));

//5-masala
// function zeroBetweenMinMax(arr) {
//     let min = Math.min(...arr);
//     let max = Math.max(...arr);

//     let minIndex = arr.indexOf(min);
//     let maxIndex = arr.indexOf(max);

//     let start = Math.min(minIndex, maxIndex);
//     let end = Math.max(minIndex, maxIndex);

//     let result = [...arr];

//     for (let i = start + 1; i < end; i++) {
//         result[i] = 0;
//     }

//     return result;
// }

// console.log(zeroBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));

//7-masala
// function removeNumber(arr, k) {
//     return arr.filter((_, index) => index !== k);
// }

// console.log(removeNumber([54, 23, 65, 12], 1));

//8-masala
// function removeDublicate(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === arr[i + 1] || arr[i] === arr[i - 1]) {
//       continue;
//     }
//     result.push(arr[i]);
//   }
//   return result;
// }

// console.log(removeDublicate([12, 43, 23, 54, 12]));
// console.log(removeDublicate([12, 43, 43, 23, 23, 54, 12, 23]));


//9-masala
// function threeElements(arr) {
// let counts = {}

// for (const num of arr) {
//   counts[num] = (counts[num] || 0) + 1
// }
// const result = []

// for (const num in counts) {
//     if (counts[num] >= 3) {
//         result.push(Number(num))
//     }
// }
// return result
// }

// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));


//10-masala
// function arrayIndexSum(arr) {
// let result = []

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     result.push(i)
//   }
// }
// return result.reduce((a, b) => a + b)
// }

// console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));