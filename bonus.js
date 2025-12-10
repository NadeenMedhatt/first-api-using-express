// var longestCommonPrefix = function (strs) {
//   if (strs.length === 0) return "";
//   let prefix = strs[0];
//   for (let i = 1; i < strs.length; i++) {
//     if (prefix == "") return "";
//     let newWord = "";
//     let length =
//       prefix.length > strs[i].length ? strs[i].length : prefix.length;
//     for (let index = 0; index < length; index++) {
//       if (prefix.startsWith(newWord + strs[i][index])) {
//         newWord += strs[i][index];
//       } else {
//         break;
//       }
//     }
//     prefix = newWord;
//   }
//   return prefix;
// };
// // let strs = ["dog", "racecar", "car"];
// let strs = ["flower", "flow", "flight"];
// console.log(longestCommonPrefix(strs));
