//write a function that returns largest number in an array

function largest(arr){
    let largest=0;
    for (let i=0;i<=arr.length;i++){
   if(largest<arr[i]){
    largest=arr[i];
   }
    }
    return largest;
}
let arr= [1.10,20,3,35,55]
result = largest(arr);
console.log(result)