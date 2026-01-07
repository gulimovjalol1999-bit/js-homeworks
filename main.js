//Amaliyot

//1-masala
////////////////////////////////////////////////////////////////////////////
// function minimumTotal(triangle) {
//     // Agar triangle bo'sh bo'lsa
//     if (!triangle || triangle.length === 0) return 0;
    
//     // Triangle ni nusxalab olamiz (original ni o'zgartirmaslik uchun)
//     const dp = triangle.map(row => [...row]);
    
//     // Pastdan yuqoriga qarab ishlaymiz
//     // Oxirgi qatordan bir oldingi qatordan boshlaymiz
//     for (let i = dp.length - 2; i >= 0; i--) {
//         for (let j = 0; j < dp[i].length; j++) {
//             // Har bir pozitsiya uchun pastdagi ikki qo'shnidan 
//             // kichigini tanlaymiz va joriy qiymatga qo'shamiz
//             dp[i][j] += Math.min(dp[i + 1][j], dp[i + 1][j + 1]);
//         }
//     }
    
//     // Eng yuqori pozitsiyadagi qiymat javob bo'ladi
//     return dp[0][0];
// }

// // Test qilish
// const triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]];
// const result = minimumTotal(triangle);

// console.log("Triangle:");
// triangle.forEach((row, i) => {
//     console.log(" ".repeat(triangle.length - i - 1) + row.join(" "));
// });
////////////////////////////////////////////////////////////////sorry 


//2-masala
// function mySorted(arr) {
// let sortedNum = []
// let otherArr = []

// for (const element of arr) {
//     if (typeof element === 'number') {
//         sortedNum.push(element)
//     }else{
//         otherArr.push(element)
//     }
// }
// return {sortedNum, otherArr}
// }

// console.log(mySorted([1, null, 4, false, 33, 44, 2,true]));


//3-masala
// function sortTypeof(arr) {
// let numbers = []
// let nulls = []
// let booleans = []
// let strings = []

// for (const element of arr) {
//     if (typeof element === "number") {
//         numbers.push(element)
//     }else if (element === null) {
//         nulls.push(element)
//     }else if (typeof element === "boolean") {
//         booleans.push(element)
//     }else if (typeof element === 'string') {
//         strings.push(element)
//     }
// }
// return {numbers, nulls, booleans, strings}
// }

// console.log(sortTypeof([1, null, 4, false, 33, "add", 44, 2,true]));


//4-masala
// function typeofArray(arr) {
// return arr.map((element) => typeof element)
// }

// console.log(typeofArray([1, null, 4, false, 33, 'letter', 44, 2,true]));
