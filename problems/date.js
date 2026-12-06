// // const date=new Date(2026, 11, 31);
// // date.getDate(); // 31
// // date.getMonth(); // 11 (December, months are zero-indexed)
// // date.getFullYear(); // 2026
// // date.getDay(); // 4 (Thursday, days are zero-indexed starting from Sunday)
// // date.getHours();
// // console.log(date.getDate());

// for (var i = 0; i < 5; i++) {
//  	setTimeout(function () {
//  	console.log(i);
//   }, 100);
// }


// function newPrice(currentPrice, discount) {
//     if (typeof currentPrice == "number" && typeof discount == "number" && discount >= 0 && discount <= 100) {
//         let discount_price =(currentPrice * discount) / 100 ;
//         let discount_rate = currentPrice - discount_price ;
//         return discount_rate.toFixed(3);
//     }

//     else {
//         return "Invalid";
//     }
// }
//     let currentPrice = 1500;
//     let discount = -1;
//     let afterDiscount = newPrice(currentPrice, discount);
//     console.log(afterDiscount);



// function validOtp(otp) {
//     if (typeof otp == "string" && otp.length == 8) {
//         return true;

//     }
//     else if(typeof otp != "string" && otp.length != 8) {
//         return "Invalid";
//     }
//     else {
//         return false;
//     }
// }

// let otp = "ph-1234";
// let isValid = validOtp(otp);
// console.log(isValid);

// function finalScore(omr) {

//      let total_score = omr.right + omr.wrong + omr.skip;
//     if (total_score == 100 && typeof omr.right == "number" && typeof omr.wrong == "number" && typeof omr.skip == "number") {
//         omr.right *= 1;
//         omr.wrong *= -0.5;
//         omr.skip *= 0;
//          total_score = omr.right + omr.wrong + omr.skip;
//         return Math.round(total_score);
//     }
//     else if (total_score!=100 || typeof omr.right != "number" || typeof omr.wrong != "number" || typeof omr.skip != "number") {
//         return "Invalid";
//     }

// }
// let BSC = {
//     right: 67,
//     wrong: 23,
//     skip: 10
// }
// let score = finalScore(BSC);
// console.log(score);

// function gonoVote(array) {
//     if (Array.isArray(array) && array.length > 0) {
//         let haCount = 0;
//         let naCount = 0;    
//         for (let i = 0; i < array.length; i++) {
//             if (array[i] === "ha") {
//                 haCount++;
//             } else if (array[i] === "na") {
//                 naCount++;
//             }
//         }
//         if (haCount > naCount) {
//             return true;
//         } else if (naCount > haCount) {
//             return false;
//         } else if(haCount==naCount){
//             return "equal";
//         }
//     } else {
//         return "Invalid";
//     }
    
// }
// let votes = ["ha", "na","na"];
// let result = gonoVote(votes);
// console.log(result);

// function  analyzeText(str) {
//     if (typeof str != "string" || str.length == 0) {
//         return "Invalid";
//     }
//     let analysis = {
//         longwords: "",
//         token:str.split(" ").join("").length,
//     };
//      for(let strings of str.split(" ")) {
//         if (strings.length > analysis.longwords.length) {
//             analysis.longwords = strings;
//         }
    
// }
// return analysis;
// }
// let text = "Hello world";
// let analysis = analyzeText(text);
// console.log(analysis);






// //Problem-01: New Price for Eid Sale
// function newPrice(currentPrice, discount) {
//     if (typeof currentPrice == "number" && typeof discount == "number" && discount >= 0 && discount <= 100) {
//         let discount_price =(currentPrice * discount) / 100 ;
//         let discount_rate = currentPrice - discount_price ;
//         return discount_rate.toFixed(3);
//     }

//     else {
//         return "Invalid";
//     }
// }
//     // let currentPrice = 1500;
//     // let discount = -1;
//     // let afterDiscount = newPrice(currentPrice, discount);
//     // console.log(afterDiscount);

// //Problem-02: OTP Validation for Zapshift

// function validOtp(otp) {
//     if (typeof otp == "string" && otp.length == 8) {
//         return true;

//     }
//     else if(typeof otp != "string" && otp.length != 8) {
//         return "Invalid";
//     }
//     else {
//         return false;
//     }
// }

// // let otp = "ph-1234";
// // let isValid = validOtp(otp);
// // console.log(isValid);

// //Problem-03: BCS Final Score Calculator
// function finalScore(omr) {

//      let total_score = omr.right + omr.wrong + omr.skip;
//     if (total_score == 100 && typeof omr.right == "number" && typeof omr.wrong == "number" && typeof omr.skip == "number") {
//         omr.right *= 1;
//         omr.wrong *= -0.5;
//         omr.skip *= 0;
//          total_score = omr.right + omr.wrong + omr.skip;
//         return Math.round(total_score);
//     }
//     else if (total_score!=100 || typeof omr.right != "number" || typeof omr.wrong != "number" || typeof omr.skip != "number") {
//         return "Invalid";
//     }


// }
// // let BSC = {
// //     right: 67,
// //     wrong: 23,
// //     skip: 10
// // }
// // let score = finalScore(BSC);
// // console.log(score);

// //Problem-04: Upcoming Gono Vote
// function gonoVote(array) {
//     if (Array.isArray(array) && array.length > 0) {
//         let haCount = 0;
//         let naCount = 0;    
//         for (let i = 0; i < array.length; i++) {
//             if (array[i] === "ha") {
//                 haCount++;
//             } else if (array[i] === "na") {
//                 naCount++;
//             }
//         }
//         if (haCount > naCount) {
//             return true;
//         } else if (naCount > haCount) {
//             return false;
//         } else if(haCount==naCount){
//             return "equal";
//         }
//     } else {
//         return "Invalid";
//     }
    
// }
// // let votes = ["ha", "na","na"];
// // let result = gonoVote(votes);
// // console.log(result);

// //Problem-05: Text Analyzer for an AI Company
// function  analyzeText(str) {
//     if (typeof str != "string" || str.length == 0) {
//         return "Invalid";
//     }
//     let analysis = {
//         longwords: "",
//         token:str.split(" ").join("").length,
//     };
//      for(let strings of str.split(" ")) {
//         if (strings.length > analysis.longwords.length) {
//             analysis.longwords = strings;
//         }
    
// }
// return analysis;
// }
// // let text = "Hello world";
// // let analysis = analyzeText(text);
// // console.log(analysis);

