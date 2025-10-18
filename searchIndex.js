//write a function that searches for an element in an array and returns the index, if the element is not present then just return -1

function searchIndex(element){
    let arr =[2,3,4,5,6,7,8,9];
   
    for(let i=0;i<=arr.length;i++){
        if (arr[i]==element){
          return i;
        }
    }
      
        return -1;

}
console.log(searchIndex(17))

