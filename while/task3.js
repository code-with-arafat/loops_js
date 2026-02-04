/***
Subtask-1:
*Display sum of all the odd numbers from 81 to 131.
 */

console.log('Task 1');
let i = 81;
let sum = 0;
while ( i <= 131) {
    if(i % 2 !== 0){
        console.log(sum ,"+" , i , ": " , sum = sum + i)

    }

    i++ ;
}


/***
Subtask-2:
*Display sum of all the even numbers from 206 to 311.
 */

console.log('Task 2');
let total = 0 ;
let j = 206 ;

while (j <= 311) {
    if(j % 2 == 0) {
        console.log(total ,'+',j ,": ", total = total +j)
    }

    j++ ;
}