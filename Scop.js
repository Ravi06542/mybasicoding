//Global Scope
//A variable declared outside a function or block can generally be accessed throughout its containing script or module.

let name = "Rahul";

function greet() {
  console.log(name);
}

greet(); // Rahul
console.log(name); // Rahul