let arr=[40,20,70,40,80,60]

console.log("task1")
console.log(arr.length)
arr.push(100)
console.log("task2")
console.log(arr)
arr.pop()
console.log("task3")
console.log(arr)
arr.unshift(2)
console.log("task4")
console.log(arr)
arr.shift()
console.log("task5")
console.log(arr)
console.log("task6")
console.log(arr.indexOf(40))
console.log("task7")
let e=70
let x=arr.indexOf(e)
if(x!==-1){
    console.log(e+" element  found")
}
else{
    console.log(e+" Element  not found")
}
console.log("task8")
console.log(arr.join(","))
console.log("task9")
console.log(arr.reverse())
console.log("task10")
console.log(arr.sort())
console.log("task11")
newarr=arr.slice(1,4)
console.log(newarr)