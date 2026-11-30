let noteinput = document.querySelector("#noteinput");
let save = document.querySelector("#save");
let load = document.querySelector("#load");
let result = document.querySelector("#result");
let clear = document.querySelector("#clear");
let i =0;

let notes = [];

giveNotes()
 
save.addEventListener("click", function(){
    notes[i] = noteinput.value;
    result.textContent ="имя сохранено";
    localStorage.setItem("notes",JSON.stringify(notes));
    console.log(notes);
    console.log(i);
    i++;
    console.log(i);
})

function giveNotes(){
      if(localStorage.getItem("notes") == null){
        return;
      }else{
        notes = JSON.parse(localStorage.getItem("notes"));
          i = notes.length;
          print();
      }
}

function print (){
       for(let e = 0; e<notes.length; e++){
    console.log(notes[e]);
   let li =  document.createElement("li")
    li.textContent = notes[e];
    result.appendChild(li)
   }
}

clear.addEventListener("click", function(){
localStorage.clear();
giveNotes();
})

load.addEventListener("click", function(){
print();
})