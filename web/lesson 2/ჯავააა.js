// 1
let scores = [85, 92, 78, 90, 88];


let totalScore = 0;
for (let i = 0; i < scores.length; i++) {
  totalScore += scores[i];
}
console.log("ქულების ჯამი:", totalScore);


let highestScore = Math.max(...scores);
console.log("უმაღლესი ქულა:", highestScore);


let averageScore = totalScore / scores.length;
console.log("საშუალო ქულა:", averageScore);


//2

function isOdd(num) {
    return num % 2 !== 0;
  }
  

  for (let i = 1; i <= 50; i++) {
    if (isOdd(i)) {
      console.log(i);
    }
  }
  


//3
function repeatString(text, count) {
    let result = '';
    let i = 0;
  
    
    while (i < count) {
      result += text;
      i++;
    }
  
    
    return result;
  }
  
 
  console.log(repeatString("გამარჯობა! ", 3)); 
  console.log(repeatString("გუგული", 5)); 
  