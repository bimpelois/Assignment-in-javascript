//const prompt=required('prompt-sync')();
//factor=1;
//multiple=0;
//for(let index=1; index<=100; index++){
//let number=parseInt("Enter a number: ");
//factor=number*index;
//multiple=number*index;
//}
//console.log('factor');


//let number = 5;
//factorial=1;
//for(let index=1;index<=number;index++){
//    factorial=number*index;
//}
//console.log('factorial');

//const prompt=require('prompt-sync')();
//const passmark = 42;
//let score1 = 35;
//    score2 = 90;
//    score3= 42;
//let score = parseInt("Enter a score: ");
//    if(score2>passmark){
//console.log('pass');
//}
//    else if(score1<passmark){
//console.log('fail');
//}
//    else{
//console.log('pass');
//}

const passmark=45;
const prompt=require('prompt-sync')();
let score = parseInt("Enter a score: ");
let count=1;
while(count<=score){
    count++;
    if(score>=passmark){
console.log('pass')
}
    else{
console.log('fail')
}
total+=count;
Average=total/count;
}
console.log(total); 
console.log(Average); 
