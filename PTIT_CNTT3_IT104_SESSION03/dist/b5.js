"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "Truong ";
let lastName = "An";
let checkLowerCase = (str) => {
    if (!str || str.length === 0) {
        return false;
    }
    let chaAtString = str.charAt(0);
    return (chaAtString === chaAtString.toUpperCase() &&
        chaAtString !== chaAtString.toUpperCase());
};
let flag = checkLowerCase(firstName);
if (flag) {
    let fullName = firstName + lastName;
    console.log(fullName);
}
else {
    firstName = firstName.charAt(0).toLocaleUpperCase() + firstName.slice(1);
    let fullName = firstName + lastName;
    console.log(fullName);
}
