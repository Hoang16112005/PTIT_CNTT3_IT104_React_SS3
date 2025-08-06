// Khai báo biến với kiểu dữ liệu tương ứng
let username: string = "Nguyen Van A";
let age: number = 25;
let job: string = "Developer";

// Định nghĩa hàm nhận 3 tham số
function showUserInfo(name: string, age: number, job: string): void {
  console.log("Username:", name);
  console.log("Age:", age);
  console.log("Job:", job);
}

// Gọi hàm với 3 biến
showUserInfo(username, age, job);
export {};
