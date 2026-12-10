let country = "Pakistan"

let programmingLanguage = "I love javascript"

console.log(country.length)

console.log(programmingLanguage.length)

let myName = "      Umer        "
console.log(myName)
console.log(myName.trimStart())
console.log(myName.trimEnd())
console.log(myName.trim())

let cityName = "Karachi"
let cityName2 = "     Lahore     "
console.log(cityName.length)
console.log(cityName2.trimStart())
console.log(cityName2.trimEnd())
console.log(cityName2.trim())

let phone = "iPhone 17 Pro Max"

console.log(phone.length)
console.log(phone[0])
console.log(phone[1])
console.log(phone[16])

console.log(phone.slice(0, 6))
console.log(phone.slice(1))

let myName2 = "MUhammad Umer Khan"
console.log(myName2.slice(0, 9))
console.log(myName2.slice(9, 13))

console.log(myName2.indexOf("K"))
console.log(myName2.lastIndexOf("U"))
console.log(myName2.slice(14))