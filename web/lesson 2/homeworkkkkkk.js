//first
const students = ["taso", "luka", "Qeti", "gio", "sali"]
//1
console.log(students[0])
console.log(students[students.length - 1])
//2
students.push("Ana")
//3
students.unshift("Barbare")
//4
console.log(students.length)
//5
students.includes("Ana")
//6
students.indexOf("Ana")
//7
students.pop(students[students.length - 1])
//8
students.shift(students[0])
//9
console.log(students)

//second
const numbers1 = [1, 2, 3, 4, 5]
const numbers2 = [6, 7, 8, 9, 10]
//1
const numbers3 = numbers1.concat(numbers2)
//2
numbers3.map((num) => num * 10)
//3
const morethan60 = numbers3.filter((num) => num > 60) //70, 80, 90, 100
//