function validateEmail(email){

let pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

return pattern.test(email);

}

/* REGISTER */

function register(){

let name=document.getElementById("regName").value;
let email=document.getElementById("regEmail").value;
let password=document.getElementById("regPassword").value;

if(name==="" || email==="" || password===""){

alert("All fields are required");
return;

}

if(!validateEmail(email)){

alert("Enter valid email");
return;

}

if(password.length < 6){

alert("Password must be at least 6 characters");
return;

}

let user={name,email,password};

localStorage.setItem(email,JSON.stringify(user));

alert("Registration Successful");

window.location.href="index.html";

}

/* LOGIN */

function login(){

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

let storedUser=JSON.parse(localStorage.getItem(email));

if(storedUser && storedUser.password===password){

localStorage.setItem("loggedInUser",email);

alert("Login Successful");

window.location.href="dashboard.html";

}

else{

alert("Invalid Email or Password");

}

}

/* LOGOUT */

function logout(){

localStorage.removeItem("loggedInUser");

alert("Logged Out");

window.location.href="index.html";

}

/* PASSWORD TOGGLE */

function togglePassword(){

let passwordField=document.querySelector(".password-box input");

if(passwordField.type==="password"){

passwordField.type="text";

}

else{

passwordField.type="password";

}

}

/* PINTEREST LOGIN REDIRECT */

function pinterestLogin(){

window.location.href="https://www.pinterest.com/login/";

}

/* RESET PASSWORD */

function resetPassword(){

let email=document.getElementById("resetEmail").value;

let newPassword=document.getElementById("newPassword").value;

let storedUser=JSON.parse(localStorage.getItem(email));

if(!storedUser){

alert("Email not registered");

return;

}

if(newPassword.length < 6){

alert("Password must be at least 6 characters");

return;

}

storedUser.password=newPassword;

localStorage.setItem(email,JSON.stringify(storedUser));

alert("Password updated successfully");

window.location.href="index.html";

}