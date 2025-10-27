//In JavaScript values are stored in variables. A variable can be defined using the var, let, or const keywords.
//Const stands for constant, meaning that the value of the variable cannot be changed once it is assigned.
//Values using "let" can be changed later in the code. It's mostly used when you expect the value to change.
//Var is the old way of defining variables and is function-scoped, while let and const are block-scoped.

// ...existing code...

/* Block Scope Explained:
 * - A block is code inside curly braces {} (if statements, loops, functions)
 * - Variables declared with let/const are only accessible inside their block
 * - Once the block ends, you can't access these variables anymore
 * Example:
 * {
 *    let x = 1;    // x only exists in this block
 * }
 * console.log(x);  // Error: x is not defined
 */


/* Function Scope Explained:
 * - Variables declared with 'var' are function-scoped
 * - They are accessible anywhere within the function where declared
 * - They ignore block boundaries (if/loops)
 * Example:
 * function example() {
 *    var x = 1;    // x exists in entire function
 *    if (true) {
 *        var y = 2; // y is also accessible outside this block
 *    }
 *    console.log(x); // Works: prints 1
 *    console.log(y); // Works: prints 2
 * }
 * console.log(x); // Error: x only exists inside function
 */


//console.log is a special command that prints messages to the console, which is useful for debugging and checking values during code execution.    

//every value in JavaScript has a type. Some common types are:
//1. Number: Represents both integer and floating-point numbers. Example: 42, 3.14
//2. String: Represents text enclosed in single or double quotes. Example: 'Hello', "World"
//3. Boolean: Represents logical values, either true or false.
//4. Object: A collection of key-value pairs. Example: {name: 'Alice', age: 30}
//5. Array: An ordered list of values. Example: [1, 2, 3, 4, 5]
//6. Undefined: A variable that has been declared but not assigned a value.
//7. Null: Represents the intentional absence of any object value.

//objects consist of properties and methods. Properties are values associated with an object, while methods are functions that belong to the object and can perform actions using the object's data.

//a function is a reusable block of code designed to perform a specific task. Functions can take inputs, called parameters, and can return an output. They help in organizing code, making it more readable and maintainable.

//the first item in a list is always at position 0, this is called 0 based indexing.

//loops are used to repeat a block of code multiple times until a certain condition is met. Common types of loops in JavaScript include "for" loops and "while" loops.

//setTimeout is a built-in JavaScript function that allows you to execute a piece of code or a function after a specified delay in milliseconds. It is commonly used for creating timed events, animations, or delaying actions in web applications. The syntax is setTimeout(function, delay), where "function" is the code to be executed and "delay" is the time to wait before execution.                                               

//arrow functions provide a shorter syntax for writing functions in JavaScript. They are often used for callbacks and functional programming techniques. Arrow functions do not have their own "this" context, which can be beneficial in certain situations, such as when working with methods inside objects or classes. The syntax is (parameters) => { function body }.                                                     

//the best practice is to put the script tag at the end of the body section in an HTML document. This ensures that the HTML content is fully loaded before the JavaScript code runs, preventing potential errors related to accessing elements that may not yet exist in the DOM. By placing the script tag just before the closing </body> tag, you improve page load performance and ensure that your scripts can interact with all elements on the page.

