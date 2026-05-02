// function awake(){
//     console.log("awake")
// }
// function pizza(callback){
//     console.log("pizza arrive")
//     callback()
// }

// pizza(awake)

// var newFunc = (a) => a
// console.log(newFunc(54))

//map => array ko transform karne ke liye

// var arr1 = [1,2,3,4,5]

// var newArr = arr1.map((item)=> item * 2 )
// console.log(newArr);

//filter kisi bhi specific elements ko find karne ke liye
// var arr2 = arr1.filter((b)=> b > 1)
// console.log(arr2)

// const users = [
//     {name: "Haseeb",
//         isActive: true
//     },
//     {name: "Ahmed",
//         isActive: false
//     },
//     {name: "Anas",
//         isActive: true
//     },
//     {name: "Farooq",
//         isActive: false
//     },
//     {name: "Hasnain",
//         isActive: true
//     },
// ]

// var arr3 = users.filter((user)=> user.isActive)
// console.log(arr3)

// var arr5 = [1, 257, 56, 7, 8, 34];

// // find
// var findUser = users.find((user) => !user.isActive)
// console.log(findUser)
// console.log(arr5.find((num) => num = 1))

//reverse
// var arr6 = [1,2,3,4,5,6,7,8,9,10]
// arr6.reverse()
// console.log(arr6)

// var arr7 = []
// for(var i = 0; i<arr6.length; i++){
//     arr7.unshift(arr6[i])
// }
// for(var i = arr6.length - 1 ; i>=0; i--){
//     arr7.push(arr6[i])
// }
// console.log(arr7)

// let smallColor = ["red","green","blue"]
// let bigColor = ["yellow","white","black"]
// let colors = smallColor.concat(...bigColor)
// console.log(colors)

// reduce

// let total = 0
// for(var i = 0; i<arr6.length; i++){
//     total += arr6[i]
// }

// console.log(total)

// var arr8 = arr6.reduce((prev,curr)=>{
//     console.log(prev,curr)
//     return prev + curr
// })
// console.log(arr8)

// var arr9 = [1,2,2,4,6,6,9,7,8,7]
// var arr10 = [38,78,65,34,3,8,53]
// question remove duplicate
// find duplicate items
// find smallest number
// find larges number
// second largest number

var arr9 = [1, 2, 2, 4, 6, 6, 9, 7, 8, 7];
var arr10 = [38, 78, 65, 34, 3, 8, 53];

// question remove duplicate
var uniqueArr = [...new Set(arr9)];
console.log("Unique Array:", uniqueArr);

// find duplicate items
var duplicates = arr9.filter((item, index) => arr9.indexOf(item) !== index);
var uniqueDuplicates = [...new Set(duplicates)];
console.log("Duplicates found:", uniqueDuplicates);

// find smallest number
var smallest = Math.min(...arr10);
console.log("Smallest:", smallest);

// find larges number
var largest = Math.max(...arr10);
console.log("Largest:", largest);

// second largest number
var secondLargest = [...new Set(arr10)].sort((a, b) => b - a)[1];
console.log("Second Largest:", secondLargest);