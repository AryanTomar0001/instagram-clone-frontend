let mainDiv_Login = document.querySelector('.main-div')
let HomePageDiv = document.querySelector('.HomePageDiv')
let heading_Right_side = document.querySelector('#heading_Right_side')
let RightSide_Main_Div = document.querySelector(".right-side")
let loginButton = document.querySelector("#loginBtn");
let username = document.querySelector('#username');
let password = document.querySelector('#pass');
let createAccBtn = document.querySelector('#CreateAccountBtn')
let CreateAccount_div = document.querySelector('#CreateAccount_div')
let form_Create_Acc_Btn = document.querySelector('#form_Create_Acc_Btn')
let signUp_name = document.querySelector('#signUp_name')
let signUp_username = document.querySelector('#signUp_username')
let signUp_number = document.querySelector('#signUp_number')
let signUp_password = document.querySelector('#signUp_password')
let Login_div = document.querySelector('#Login_div')
let usernameValue = "";
let passwordValue = "";

let users = JSON.parse(localStorage.getItem("users")) || []
let currentUser = JSON.parse(localStorage.getItem("currentUser"))
if (currentUser) {
    window.location.href = "feed.html"
}
loginButton.disabled = true;
function validation() {
    if (username.value.trim().length > 3 && password.value.trim().length > 3) {
        loginButton.disabled = false;
    } else {
        loginButton.disabled = true;
    }
}
username.addEventListener('input', (e) => {
    usernameValue = e.target.value
    validation();
})
password.addEventListener('input', (e) => {
    passwordValue = e.target.value
    validation()
})
//loginButton
loginButton.addEventListener('click', (e) => {
    //get data to localstorage
    let getUsers = JSON.parse(localStorage.getItem("users")) || []
    //check user is available in localStorage 
    let user = getUsers.find((data) => {
        return (
            data.username == usernameValue && data.password == passwordValue);
    });
    if (user) {
        heading_Right_side.textContent = ("Login Successfully ");
        localStorage.setItem("currentUser", JSON.stringify(user))
        window.location.href = "feed.html"

    } else {
        heading_Right_side.textContent = "Invalid username or password";
        isLogin = false
    }

    username.value = "";
    password.value = ""
    e.preventDefault();
    validation()
})

//SignUp Local Storage Setup


//SIgnUp Page
form_Create_Acc_Btn.disabled = true;
function CreateAcc_validation() {
    if ((signUp_password.value.trim().length > 4 && signUp_username.value.trim().length > 4) && (signUp_name.value.trim().length > 4 && signUp_number.value.trim().length > 4)) {
        form_Create_Acc_Btn.disabled = false;
    } else {
        form_Create_Acc_Btn.disabled = true
    }
    // console.log("disableChecked",form_Create_Acc_Btn)
}
signUp_username.addEventListener('input', () => {
    CreateAcc_validation();
})
signUp_password.addEventListener('input', () => {
    CreateAcc_validation();
})
signUp_name.addEventListener('input', () => {
    CreateAcc_validation();
})
signUp_number.addEventListener('input', () => {
    CreateAcc_validation();
})

form_Create_Acc_Btn.addEventListener('click', (e) => {
    e.preventDefault()
    console.log("Account create successfully")
    let user = {
        id:Date.now(),
        name: signUp_name.value,
        username: signUp_username.value,
        password: signUp_password.value,
        number: signUp_number.value,
    }
    users.push(user)
    localStorage.setItem("users", JSON.stringify(users))
    console.log(localStorage.getItem("users"))
    signUp_password.value = ""
    signUp_username.value = ""
    signUp_name.value = ""
    signUp_number.value = ""
    CreateAcc_validation();
    Login_div.style.display = "inherit";
    CreateAccount_div.style.display = "none";
    heading_Right_side.textContent = ("Account Create Successfully Log into Instagram ");
})
createAccBtn.addEventListener('click', () => {
    heading_Right_side.textContent = ("Sign up to see photos and videos from your friends");
    Login_div.style.display = "none";
    CreateAccount_div.style.display = "inherit";


})
