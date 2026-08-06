//Keywords (let, var, const)
//Variable/ container name 
//Value

//Varable declaration & initilization

//Declaration & initilization in one line:
// let age = 30;

//Declaration first, then assignment:
// let country;
// country = "India";
// console.log(country)

//Multiple declarations, then assignments:
// let firstName, lastName;
// firstName = 'Yash';
// lastName = 'Gunjal';
// console.log(firstName);
// console.log(lastName);

//Multiple Declaration in one line:
// let age1 = 20, 
// job = "Developer", 
// country1 = "India"

//!-----Primitive Data Types in JS-----!
//*1. Numbers

let age = 25;
console.log(typeof age);
let price = 19.99;

//*2. Strings

let greeting = "Hello, World!";
console.log(typeof greeting);

//*3. Booleans

let isStudent = false;
console.log(typeof isStudent);

//*4. Undefined

let FutureGole;
console.log(typeof FutureGole);

//*5. Null

let CurrentJob = null;
console.log(typeof CurrentJob);  

//! ----- Non-Primitives -----

//*1. Arrays

let fruits = ["Apple", "Banana", "Kiwi"];
let mixedData = [true, 30, 199.99, "Yash", [1, 2, 3]];


//* Objects

let person = {
    firstName:'Yash',
    lastName:"Gunjal",
    age: 20,
};

let amount = 40;
amount = 100; //reassigned
amount = 0;

const carName = "Rolls Royce";
// carName = "Land Rover";
console.log(carName);
