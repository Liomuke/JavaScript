function introduce(person) {
console.log("Hi my name is" + person.name);
if (person.age >= 18) { 
    console.log("I am an adult.");
} else {
    console.log("I am a minor.");                       
}   

} introduce({name: "Tio", age: 17});




