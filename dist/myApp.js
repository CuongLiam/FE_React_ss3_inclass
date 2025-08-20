let a = 5;
// a = "hello"; // error
a = 100;
function greet(name) {
    console.log("Hello " + name);
}
const sum = (a, b) => {
    return a + b;
};
greet("John");
console.log(sum(a, 2));
let b;
b = 5;
b = "hello";
b = true;
b = { name: "John" };
const printString = (str) => {
    while (true) {
        console.log(str);
    }
};
// enum 
var Sex;
(function (Sex) {
    Sex["male"] = "male";
    Sex["female"] = "female";
    Sex["other"] = "other";
})(Sex || (Sex = {}));
let sex = Sex.male;
console.log(sex);
// literalType
let status;
status = 200;
console.log(status);
status = "ok";
console.log(status);
export {};
//# sourceMappingURL=myApp.js.map