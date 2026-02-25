function raj(){

const get_username = document.getElementById("username")
const get_password = document.getElementById("password")
const get_success = document.getElementById("success")


const username = get_username.value;
const password = get_password.value;


// original id and password...

const original_username = "aslam@gmail.com";
const original_password = "0000";


const check_condition = 

(username == "" && password == "") ? "filled cannot empty":
(username == "") ? "please enter your username":
(password == "") ? "please enter your password":
(username != original_username && password != original_password) ? "invalid username and password":
(username != original_username) ? "please enter correct username":
(password != original_password) ? "please enter correct password":
(username == original_username && password == original_password) ? "login successfull" : "login failed";

get_success.textContent = (check_condition)
}