"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let inputString = "hello world apple banana orange pumpkin cucumber";
function findLongWordInString(strings) {
    let words = strings.split(" ");
    let longWord = "";
    for (let word of words) {
        let unique = new Set(word);
        if (unique.size === word.length) {
            if (word.length > longWord.length) {
                longWord = word;
            }
        }
    }
    return longWord;
}
let result = findLongWordInString(inputString);
console.log(` Từ dài nhất không có kí tự trùng ${result}`);
