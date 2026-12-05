const Daymapinput = document.querySelector(".Daymap");
const ol = document.querySelector("ol")

const arr = [];

function displayDaymap () {
    ol.innerHTML ="";


for (let j = 0; j < arr.length; j++){
  ol.innerHTML += "<li>" + arr[j] +
  "<button onclick= 'deleteDaymap(" + j + ")'>Delete</button>"+
 
 "<button onclick= 'editDaymap(" + j + ")'>Edit</button>" + "</li>";

}
}

function addDaymap (){
 arr.push(Daymapinput.value);
 displayDaymap();
 Daymapinput.value = "";
}

function deleteDaymap(index){
    arr.splice(index, 1);
    displayDaymap();
}

function editDaymap(index){
  const updatedValue = prompt("Edit your task");
  if(updatedValue === null) return;
  arr[index] = updatedValue;
  displayDaymap();
}