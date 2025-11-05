//local storage example
// Save a value
localStorage.setItem("username", "Satheesh");

// Retrieve the value
let name = localStorage.getItem("username");
console.log("From localStorage:", name);

// Remove the value (optional)
localStorage.removeItem("username");



//session storage example

// Save a value
sessionStorage.setItem("userRole", "Admin");

// Retrieve the value
let role = sessionStorage.getItem("userRole");
console.log("From sessionStorage:", role);

// Remove the value (optional)
sessionStorage.removeItem("userRole");