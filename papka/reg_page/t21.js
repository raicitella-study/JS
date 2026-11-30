let inputUsername = document.getElementById("username");
let inputLogin = document.getElementById("login");
let inputPassword = document.getElementById("password");
let inputAge = document.getElementById("age");

let error = document.getElementById("error");

let button = document.getElementById("button");

let user = {}

button.addEventListener("click", function(){
    let username = inputUsername.value.trim();
    if(username.length < 3){
       error.textContent = "Юзернейм не может быть меньше 3 символов!";
    }
    else{
        error.textContent = "";
    }
    let login = inputLogin.value.trim();
    if(!login.includes("@")){
        error.textContent = "Введена некорректная почта!";
        }
    else if(login.includes("@") && username.length >= 3) {
        error.textContent = "";
        }
    let password = inputPassword.value.trim();
    if(password.length < 8){
        error.textContent = "Пароль не может быть короче 8 символов!";
        }
    else if(password.length >=8 && username.length >= 3 &&login.includes("@") ) {
        error.textContent = "";
        }
    let age =Number( inputAge.value);
    if(age < 18 && age>0){
        error.textContent = "Доступ запрещен!";
        }
    else if(age<=0) {
        error.textContent = "Введен некорректный возраст!";
        }
    else if(password.length >=8 && username.length >= 3 && login.includes("@") && age >=18 ) {
        error.style.color = "green";
        user = {
        username: username,
        age: age,
        login: login,
        password: password,
        }
        console.log(user);
        
        error.textContent = "Вы зарегистрированны!";
        }
})

