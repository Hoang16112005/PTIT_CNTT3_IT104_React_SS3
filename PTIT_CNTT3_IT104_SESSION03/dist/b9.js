"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toNumber(value) {
    let num = Number(value);
    return isNaN(num) ? null : num;
}
function sum(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multily(a, b) {
    return a * b;
}
function divile(a, b) {
    return a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0 || !Number.isInteger(n))
        return "chỉ nhận số nguyen duong";
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
function calculate(choice) {
    let input1 = document.getElementById("input1").value;
    let input2 = document.getElementById("input2").value;
    let resultElement = document.getElementById("result");
    let num1 = toNumber(input1);
    let num2 = toNumber(input2);
    let result = "";
    if (choice === "!") {
        if (num1 === null) {
            result = "input 1 khong hop le";
        }
        else {
            result = factorial(num1);
        }
    }
    else {
        if (num1 === null || num2 === null) {
            result = "một trong hai đầu vào khong hợp lệ";
        }
        else {
            switch (choice) {
                case "+":
                    result = sum(num1, num2);
                    break;
                case "-":
                    result = subtract(num1, num2);
                    break;
                case "*":
                    result = multily(num1, num2);
                    break;
                case "/":
                    result = divile(num1, num2);
                    break;
                case "^":
                    result = power(num1, num2);
                    break;
                case "√":
                    result = sqrt(num1, num2);
                    break;
                default:
                    result = "Phép toán không hỗ trợ";
            }
        }
    }
    resultElement.textContent = "Kết quả : " + result;
}
let buttons = document.querySelectorAll(".calculate");
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        let option = btn.value;
        console.log(option);
        calculate(option);
    });
});
