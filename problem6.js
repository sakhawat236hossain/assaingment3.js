/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var currentSalary = startingSalary ;
for (var i = 0; i < experience; i++) {
currentSalary = currentSalary + (currentSalary * 0.05); 

}
currentSalary = currentSalary.toFixed(2);
console.log(currentSalary);