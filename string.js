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

let favoriteFruit = "I like Mangos"

console.log(favoriteFruit.includes("love"))

let favoriteCountry = "I am from Pakistan, I love Karachi"

console.log(favoriteCountry.includes("Pakistan") )

console.log(favoriteCountry.includes("lahore"))

console.log(favoriteCountry.replace("Karachi", "Islamabad"))
console.log(favoriteCountry.replace("Pakistan","China"))

let name = "Muhammad Umer"
let age = 17

console.log(`I am ${name}, I am ${age} years old.`)

{
    let myName = "Muhammad Ali"
    let myAge = 22
    let myCity = "Karachi"
    let myProfession = "Student"

    console.log(`my name is ${myName},i am ${myAge} i am from ${myCity} my profession is ${myProfession} ` )
    console.log("My name is ", myName, "I am ", myAge)
}

{
    let firstName = "Muhammad"
    let lastName = " Umer"

    console.log(firstName)
    console.log(lastName)

    console.log(firstName.concat(lastName))

   
}


{
    let country = " pakistan"   
    let city = "Karachi"
    console.log(city.concat(country))
}

{
    let branchCode = "143"
    let accountNumber = "97235923"

    console.log(branchCode.concat(accountNumber))

}

{
    let website = "https://example.com"

    console.log(website.startsWith("https:"))
    console.log(website.endsWith(".pk"))
}

{
    let myPhone = "iPhone 18 Pro Max"

    console.log(myPhone.startsWith("iPhone"))
    console.log(myPhone.startsWith("sumsung"))
}