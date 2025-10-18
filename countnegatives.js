//write a function that returns the number of negative numbers in an array


function check(arr){
    let count= 0;
 for(i=0;i<=arr.length;i++){
    if (arr[i]<0){
       count=count+1;
    }
    
 }
return count;
}
  let arr=[-1,3,-4,5,-8]
 
 console.log(check(arr))