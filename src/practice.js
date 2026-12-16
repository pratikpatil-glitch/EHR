const obj = [{
    name: "vishal",
    roll: 10
},
{
    name: "rahul",
    roll: 10
},
{
    name: "keshav",
    roll: 10
}]


const later = obj.map((element) => {
    return String.toUpperCase(element);
})

console.log(later);

