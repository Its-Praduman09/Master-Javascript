// using slice
const arr=['item1','item2','item3','item4','item5'];
const newArr=arr.slice(0,3);
console.log(newArr);
console.log(arr);   // original array remains unchanged
// using splice
const arr2=['item1','item2','item3','item4','item5'];
const removedItems=arr2.splice(1,2,'newItem1','newItem2');
console.log(arr2);

console.log(removedItems);  // contains the removed items
