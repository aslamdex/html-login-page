function raj(){
const get_username = document.getElementById("username");
const get_password = document.getElementById("password");
const get_para = document.getElementById("para" );


const username = get_username.value;
const password = get_password.value;


// original id and password....

const original_username = "raj@gmai.com";
const original_password = "4444";



const check_condition =

(username == "" && password == "") ? "filled cannot empty":
(username == "") ? "please enter your username":
(password == "") ? "please enter your password":
(username != original_username && password != original_password) ? "invalid id and password":
(username != original_username) ? "please enter correct username":
(password != original_password) ? "please enter correct password":
(username == original_username && password == original_password) ? "login successfull" : "login failed";


get_para.textContent = (check_condition)

}