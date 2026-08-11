//js pgm to create & use reusable utility module for student marks calculation
const marks=require("./marks.js")
let total=marks.calculateTotal(50,90,70)
let avg=marks.calculatePercentage(total)
console.log(`total marks of three subjects=${total}`)
console.log(`Percentage=${avg}`)