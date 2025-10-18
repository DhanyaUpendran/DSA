//find the 2nd largest num from the array

function check(arr){
    let num= 0
    let num2= 0
    for (let i=0;i<arr.length;i++){
  if(arr[i]> num ){
     num2=num;
  num=arr[i];
}
else if (arr[i]>num2 && num != arr[i]){
    num2=arr[i]
}

}
return num2;
}
let arr=[2,4,6,7,9,9,9,8]
result = check(arr);
console.log(result)
