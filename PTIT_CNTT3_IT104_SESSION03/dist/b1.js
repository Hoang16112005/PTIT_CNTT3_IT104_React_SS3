"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Khai báo biến với kiểu dữ liệu tương ứng
let username = "Nguyen Van A";
let age = 25;
let job = "Developer";
// Định nghĩa hàm nhận 3 tham số
function showUserInfo(name, age, job) {
    console.log("Username:", name);
    console.log("Age:", age);
    console.log("Job:", job);
}
// Gọi hàm với 3 biến
showUserInfo(username, age, job);
