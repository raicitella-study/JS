//текущий ход
let move = 1;
//просто да
let newgame = true;
//массив с названными городами
let list = [];
//получаем все нужные нам поля из index
let letter= document.querySelector("#letter");

let player1Input = document.querySelector("#input1");
let player2Input = document.querySelector("#input2");

let player1button = document.querySelector("#button1");
let player2button= document.querySelector("#button2");

let errors= document.querySelector("#errors");
//Ну типо, отслеживаем нажатие enter
document.addEventListener("keydown", function(event){
   if(event.key == "Enter" && move == 1){
    player1button.click();
   }else if (event.key == "Enter" && move == 2){
    player2button.click();
   }
})


//игрок 1
player1button.addEventListener("click", function(){
    if(move === 1){
        if(player1Input.value.trim() == ""){
            errors.textContent = "Вы не ввели город!";
        }else{
            if(list.includes(player1Input.value)){
                errors.textContent = "Город уже был назван! ";
            return;
            }else{
            if(newgame){
                        errors.textContent = " ";
            if(player1Input.value[player1Input.value.length-1] == "ъ" || player1Input.value[player1Input.value.length-1] == "ь"){
                 letter.textContent = `${player1Input.value[player1Input.value.length-2]}`;
            }else{
                 letter.textContent = `${player1Input.value[player1Input.value.length-1]}`;
            }
            player2Input.value = "";
            move = 2;
             list.push(player1Input.value);
            player2Input.focus();
            newgame=false;
            }else if(player1Input.value[0] == letter.textContent){
                  errors.textContent = " ";
            letter.textContent = `${player1Input.value[player1Input.value.length-1]}`;
            player2Input.value = "";
            move = 2;
             list.push(player1Input.value);
            player2Input.focus();
              
            }else{
                       errors.textContent = "НЕ ТА БУКВА ";
            }
            }
        }
    }else if (move != 1 &&  player1Input.value.length >0){
        errors.textContent = "Сейчас вводит слово игрок 2!";
    }
})


//игрок 2
player2button.addEventListener("click", function(){
    if(move === 2){
        if(player2Input.value.trim() == ""){
            errors.textContent = "Вы не ввели город!";
        }else{
            if(list.includes(player2Input.value)){
                errors.textContent = "Город уже был назван! ";
            return;
            }else{
         if(player2Input.value[0] ==letter.textContent){
                  errors.textContent = " ";
                   if(player2Input.value[player2Input.value.length-1] == "ъ" || player2Input.value[player2Input.value.length-1] == "ь"){
                 letter.textContent = `${player2Input.value[player2Input.value.length-2]}`;
            }else{
                 letter.textContent = `${player2Input.value[player2Input.value.length-1]}`;
            }
            player1Input.value = "";
            move = 1;
             list.push(player2Input.value);
            player1Input.focus();
              
            }else{
                       errors.textContent = "НЕ ТА БУКВА ";
            }
            }
        }

    }else if (move != 2 &&  player2Input.value.length >0){
        errors.textContent = "Сейчас вводит слово игрок 1!";
    }
})
