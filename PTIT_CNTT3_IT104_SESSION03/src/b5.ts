let firstName: string = "Truong ";
let lastName: string = "An";
let checkLowerCase = (str: string): boolean => {
  if (!str || str.length === 0) {
    return false;
  }
  let chaAtString = str.charAt(0);
  return (
    chaAtString === chaAtString.toUpperCase() &&
    chaAtString !== chaAtString.toUpperCase()
  );
};
let flag: boolean = checkLowerCase(firstName);
if (flag) {
  let fullName = firstName + lastName;
  console.log(fullName);
} else {
  firstName = firstName.charAt(0).toLocaleUpperCase() + firstName.slice(1);
  let fullName = firstName + lastName;
  console.log(fullName);
}
export {};
