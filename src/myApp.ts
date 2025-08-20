let a : number = 5;

// a = "hello"; // error
a = 100;


function greet(name: string): void{
    console.log("Hello " + name);
}

const sum = (a : number, b : number) : number=>{
    return a + b;
}

greet("John");
console.log(sum(a, 2));

let b : any;

b = 5;
b = "hello";
b = true;
b = {name: "John"};

const printString = (str : string) : never=>{
    while(true){
        console.log(str);
    }
}

// enum 
enum Sex{
    male = "male",
    female = "female",
    other = "other"
}
let sex : Sex = Sex.male;

console.log(sex);

// literalType

let status : number | string;

status = 200;
console.log(status);
status = "ok";
console.log(status);
