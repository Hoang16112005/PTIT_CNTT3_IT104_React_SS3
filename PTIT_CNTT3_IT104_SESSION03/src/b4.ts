let strValue: string = "2";
let numValue: number = 2;

// So sánh bằng ==
// console.log(strValue == numValue); //  true: vì so sánh giá trị, JavaScript sẽ chuyển "2" sang số 2

// So sánh bằng ===
// console.log(strValue === numValue); //  false: vì kiểu khác nhau (string !== number)

// Giải thích:
// == : chỉ so sánh giá trị, nên "2" == 2 là đúng
// === : phải giống cả giá trị lẫn kiểu, nên "2" !== 2 là sai
export {};
