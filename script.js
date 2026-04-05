// // დავალება 1

// function getStringLength(str) {
//     return str.length;
// }

// console.log(getStringLength("Hello EU"));

// // დავალება 2

// function countA(text) {
//     let count = 0;

//     for (let i = 0; i < text.length; i++) {
//         if (text[i].toLowerCase() === "a") {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countA("gamarjoba"));

// // დავალება 3

// function countSubstring(str, sub) {
//     let count = 0;
//     let position = 0;

//     while (true) {
//         let found = str.indexOf(sub, position);

//         if (found === -1) break

//         count++;
//         position = found + sub.length
//     }

//     return count;
// }

// let text = "eu UNI eu eu EUUNI"
// let result = countSubstring(text, "eu")

// console.log(result);


// // დავალება 4

// function printCharCodes(str) {
//     for (let i = 0; i < str.length; i++) {
//         console.log(str.charCodeAt(i));
//     }
// }

// printCharCodes("SUNG");

// // დავალება 5 

// function generate40CharString() {
//     let result = "";
//     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

//     for (let i = 0; i < 40; i++) {
//         let randomIndex = Math.floor(Math.random() * chars.length);
//         result += chars.charAt(randomIndex);
//     }
//     return result;
// }

// console.log(generate40CharString());


// // დავალება 6

// function generateRandomString(n) {
//     let result = "";
//     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

//     for (let i = 0; i < n; i++) {
//         let randomIndex = Math.floor(Math.random() * chars.length);
//         result += chars.charAt(randomIndex);
//     }
//     return result;
// }

// console.log(generateRandomString(19));

// // დავალება 7

// function generate20CharString(n) {
//     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let sentence = "";

//     for (let i = 0; i < 20; i++) {
//         let word = "";

//         for (let j = 0; j < n; j++) {
//             let randomIndex = Math.floor(Math.random() * chars.length);
//             word += chars.charAt(randomIndex);
//         }

//         sentence += word;
//         if (i < 19) sentence += " ";
//     }

//     return sentence;
// }

// console.log(generate20CharString(4))

// // დავალება 8

// function generateWords(m, n, k) {
//     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let sentence = "";

//     for (let i = 0; i < k; i++) {
//         let word = "";

//         let length = Math.floor(Math.random() * (n - m + 1)) + m;

//         for (let j = 0; j < length; j++) {
//             let randomIndex = Math.floor(Math.random() * chars.length);
//             word += chars.charAt(randomIndex);
//         }

//         sentence += word;
//         if (i < k - 1) sentence += " ";
//     }

//     return sentence;
// }

// console.log(generateWords(3, 6, 5));

// // დავალება 9

// function checkWords(text, words) {
//     for (let i = 0; i < words.length; i++) {
//         if (!text.includes(words[i])) {
//             return false;
//         }
//     }
//     return true;
// }

// console.log(checkWords("hello world this is js", ["world", "js"]));

// console.log(checkWords("hello world", ["Uni", "EU"]));

// // დავალება 10

// function censorText(text, badWords) {
//     for (let i = 0; i < badWords.length; i++) {
//         let word = badWords[i];
//         let replacement = "*".repeat(word.length);
//         let regex = new RegExp(word, "gi");
//         text = text.replace(regex, replacement);
//     }
//     return text;
// }

// let sentence = "You are dumb and lazy";
// let badWords = ["dumb", "and"];

// console.log(censorText(sentence, badWords));

// // დავალება 11

// function analyzeString(str) {
//     let unique = "";
//     let frequncy = {};

//     for (let char of str) {
//         if (frequncy[char]) {
//             frequncy[char]++;
//         } else {
//             frequncy[char] = 1;
//         }

//         if (!unique.includes(char)) {
//             unique += char;
//         }
//     }

//     return {
//         uniqueString: unique,
//         frequncy: frequncy
//     };
// }

// let result1 = analyzeString("Georgia");

// console.log("Unique:", result1.uniqueString);
// console.log("Frequency:", result1.frequncy);

// // დავალება 13  

// function countSubstring(str, sub) {
//     let count = 0;

//     for (let i = 0; i <= str.length - sub.length; i++) {
//         if (str.substring(i, i + sub.length) === sub) {
//             count++;
//         }
//     }

//     return count;
// }

// let result2 = countSubstring("EUuni", "EU");
// console.log(result2);



