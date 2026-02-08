// function greet(name){
//     return `hello, ${name}!`;
// }


// greet();

// let greetfunction = (name) => console.log(`hello, ${name}!`);
// greetfunction("taso");

// const numbers = [1, 10, 3, 6, 2, 30];
// numbers.sort((a, b) => a - b);
// console.log(numbers);


//  const cars = ["saab", "volvo","audi", "bmw"]
// cars.sort((a,b) => b.localeCompare(a))
// console.log(cars)

//  cars.push("audi") //amatebs elements boloshi
//  cars.pop()//aklebs elements bolloshi
//  cars.shift()//aklebs pirvel elemens
//  cars.unshift()//amatebs pirvel elements
 

// const numbers = [1, 3, 5, 10];
// const doubleNumbers = numbers.map((num) => num * 2);
// console.log(numbers)
// console.log(doubleNumbers)


const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = numbers.filter((num) => num % 2 == 0);
const oddNumbers = numbers.filter((num) => num % 2 == 1);
console.log(numbers);
console.log(evenNumbers);
console.log(oddNumbers);
