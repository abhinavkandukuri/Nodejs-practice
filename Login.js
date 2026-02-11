const registration = require('./Regiatrations')

function sayHello() {
    console.log("Hello, World!");
}
sayHello();
const is_Exisiting = registration.CheckRegistration1();
if(is_Exisiting){
    console.log("User already exists.");
}else{
    registration.UnRegisteredUser3();
    registration.RegisterUser2();
    console.log("User registered successfully.");
}
