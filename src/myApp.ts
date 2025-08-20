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


