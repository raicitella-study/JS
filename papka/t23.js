// const students = [];

// const student = {
//     id: 1,
//     name: "Ivan",
//     age: 20,
//     group: "ISP2523"
// }

// students.push(student);

// students.push( {
//     id: 2,
//     name: "Kirill",
//     age: 22,
//     group: "ISP2523"
// });

// students.forEach(student => {
//     console.log(student.name);
// });

// const student2 = students.find(function(item){
//     return item.id == 2;
// }) 

// console.log(student2);

//создвть, прочитать, удалить, обновить

const sl = document.querySelector("#liststudent");

const students = [{
     id: 1,
    name: "Ivan",
    age: 20,
    group: "ISP2523"
},
{
     id: 2,
     name: "Kirill",
     age: 22,
     group: "ISP2523"
 }
];
function renderStudents(){
sl.innerHTML = " ";

students.forEach(student => {
    const li = document.createElement("li");

    li.textContent = 
    student.name + ", " +
    student.age + "лет, " + "группа: " +
    student.group;

    sl.append(li);
});}

renderStudents();