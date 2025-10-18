function smallest(arr){
    let smallest= Infinity;
    for(let i=0;i<=arr.length;i++){
  if(arr[i]<smallest){
    smallest=arr[i];
  }
    }
    return smallest;
}
let arr =[2,3,6,8,9,1]
let result= smallest(arr);
console.log(result)