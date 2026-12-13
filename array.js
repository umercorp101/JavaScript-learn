let marks = [52, 92, 19, 69, 32, 40, 83]
marks.push(95)

console.log(marks)

marks.push(100)
console.log(marks)

let numbers = [44, 55, 66, 77]
numbers.pop()
console.log(numbers)

{
    let numbers = [23, 539, 259, 29]

    numbers.unshift(100)
    console.log(numbers)

    let marks = [52, 92, 19, 69, 32, 40, 83]
    marks.shift()
    console.log(marks)
}

let countryNames = ["Pakistan", "China", "USA", "Russia", "UAE"]

countryNames.push("Canada")
console.log(countryNames)

countryNames.unshift("Turkey")
console.log(countryNames)

countryNames.shift()
console.log(countryNames)

countryNames.pop()
console.log(countryNames)


let phoneNames = ["Huawei", "iPhone", "Samsung", "Xiaomi"]

phoneNames.unshift("infinix")
console.log(phoneNames)

phoneNames.push("oppo")
console.log(phoneNames)
phoneNames.shift()
console.log(phoneNames)
phoneNames.pop()
console.log(phoneNames)