/*________________________Q1___________
let a = 10;

document.write(`
  <h3>Result:</h3>
  <p>The value of a is: ${a}</p>
  <hr>
  <p>The value of ++a is: ${++a}</p>
  <p>Now the value of a is: ${a}</p>
  <hr>
  <p>The value of a++ is: ${a++}</p>
  <p>Now the value of a is: ${a}</p>
  <hr>
  <p>The value of --a is: ${--a}</p>
  <p>Now the value of a is: ${a}</p>
  <hr>
  <p>The value of a-- is: ${a--}</p>
  <p>Now the value of a is: ${a}</p>
`);
*/
/*___________________Q2_______________

var a = 2, b = 1;
var result = --a - --b + ++b + b--;

document.write(`
  a is ${a}<br>
  b is ${b}<br>
  result is ${result}
`);

*/
/*_____________________Q3_________________

let userName = prompt("Please enter your name:");


if (userName) {
    alert(`Hello, ${userName}! Welcome!`);
} else {
    alert("Hello there! Welcome!");
}
    */
/*______________Q5_________________

let userInput = prompt("Enter a number for multiplication table:");


let number = userInput ? parseInt(userInput) : 5;


if (isNaN(number)) {
    number = 5; 
}


let tableHTML = `<h2>Multiplication Table of ${number}</h2>`;
tableHTML += '<table border="1">';

for (let i = 1; i <= 10; i++) {
    tableHTML += `<tr><td>${number} × ${i}</td><td>= ${number * i}</td></tr>`;
}

tableHTML += '</table>';

document.write(tableHTML);
*/
/*__________________Q6__________________

let subject1 = prompt("Enter first subject name:") || "English";
let subject2 = prompt("Enter second subject name:") || "Math";
let subject3 = prompt("Enter third subject name:") || "Urdu";


const totalMarksPerSubject = 100;

let marks1 = parseInt(prompt(`Enter obtained marks for ${subject1}:`)) || 0;
let marks2 = parseInt(prompt(`Enter obtained marks for ${subject2}:`)) || 0;
let marks3 = parseInt(prompt(`Enter obtained marks for ${subject3}:`)) || 0;

let totalObtained = marks1 + marks2 + marks3;
let totalPossible = totalMarksPerSubject * 3;
let percentage = (totalObtained / totalPossible) * 100;

let resultTable = `
  <h2>Result Summary</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <thead>
      <tr>
        <th>#</th>
        <th>Subject</th>
        <th>Total Marks</th>
        <th>Obtained Marks</th>
        <th>Percentage</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>${subject1}</td>
        <td>${totalMarksPerSubject}</td>
        <td>${marks1}</td>
        <td>${(marks1 / totalMarksPerSubject * 100).toFixed(0)}%</td>
      </tr>
      <tr>
        <td>2</td>
        <td>${subject2}</td>
        <td>${totalMarksPerSubject}</td>
        <td>${marks2}</td>
        <td>${(marks2 / totalMarksPerSubject * 100).toFixed(0)}%</td>
      </tr>
      <tr>
        <td>3</td>
        <td>${subject3}</td>
        <td>${totalMarksPerSubject}</td>
        <td>${marks3}</td>
        <td>${(marks3 / totalMarksPerSubject * 100).toFixed(0)}%</td>
      </tr>
      <tr style="font-weight: bold;">
        <td colspan="2">Total</td>
        <td>${totalPossible}</td>
        <td>${totalObtained}</td>
        <td>${percentage.toFixed(0)}%</td>
      </tr>
    </tbody>
  </table>
`;


document.write(resultTable);
*/

