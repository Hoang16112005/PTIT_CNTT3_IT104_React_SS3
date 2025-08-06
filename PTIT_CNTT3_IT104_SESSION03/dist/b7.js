"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let str = "banana";
let result = "";
for (let item of str) {
    if (!result.includes(item)) {
        result += item;
    }
}
console.log(result);
