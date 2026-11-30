let name = document.querySelector("#name");
let age = document.querySelector("#age");
let group = document.querySelector("#group");

const sl = document.querySelector("#liststudent");

let create = document.querySelector("#create");

let idDelStudent = document.querySelector("#delStudent");
let deleteStudent = document.querySelector("#delete");

let edit = document.querySelector("#edit");
let find = document.querySelector("#find");
let drop = document.querySelector("#drop");
let clear = document.querySelector("#clear");

let id = localStorage.length;

let findState = false;

renderStudents();

create.addEventListener("click", function(){
    
    let nameStudent = name.value.trim();
    let ageStudent = age.value;
    let groupStudent = group.value.trim();
    let newStudent = {
        id: id,
        nameStudent: nameStudent,
        ageStudent: ageStudent,
        groupStudent: groupStudent
    };
     localStorage.setItem(id,JSON.stringify(newStudent));
     id++;
     renderStudents();
})

edit.addEventListener("click", function(){
    let idEditStudent = idDelStudent.value;
    let nameStudent = name.value.trim();
    let ageStudent = age.value;
    let groupStudent = group.value.trim();
    let newStudent = {
        id: idEditStudent,
        nameStudent: nameStudent,
        ageStudent: ageStudent,
        groupStudent: groupStudent
    };
     localStorage.setItem(idEditStudent,JSON.stringify(newStudent));
     renderStudents();
})

drop.addEventListener("click", function(){
    findState = false;
     renderStudents();
})

clear.addEventListener("click", function(){
   localStorage.clear();
   id=localStorage.length;
   renderStudents();
})

deleteStudent.addEventListener("click", function(){
    let idStudent= idDelStudent.value;
    localStorage.removeItem(idStudent)
    renderStudents();
    console.log(localStorage.length);
})

find.addEventListener("click", function(){
    findState = true;
   renderStudents()
})

function findStudentName(){
     let idStudent= idDelStudent.value;
    let studentsArray = [];
    for(let i =0; i<localStorage.length;i++){
        studentsArray.push(JSON.parse(localStorage.getItem(localStorage.key(i))));
    }
let findname = studentsArray.find(function(obj){
    return obj.nameStudent == idStudent;
})

const li = document.createElement("li");

    li.textContent = 
    findname.nameStudent + ", " +
    findname.ageStudent + "лет, " + "группа: " +
    findname.groupStudent;

    sl.append(li);
}

function renderStudents(){
sl.innerHTML = " ";
if(localStorage.length > 0){
    if(!findState){
        for(let i =0; i<localStorage.length; i++){
  
    let student = JSON.parse(localStorage.getItem(localStorage.key(i)));

    const li = document.createElement("li");

    li.textContent = 
    student.nameStudent + ", " +
    student.ageStudent + "лет, " + "группа: " +
    student.groupStudent+"    ["+
    student.id+"]";

    sl.append(li);
}
    }else if(findState){
        findStudentName();
    }
    
}else{
    return;
}}


