// seleziono la lampadina
const lampElem = document.getElementById("lamp");

// seleziono il bottone
const btnElem = document.getElementById("btn");

// variabile booleana
let isLampOn = false;

// event listener al bottone
btnElem.addEventListener("click", function () {

    // verifico che ci sia presente la parola Accendi nel bottone
  if (isLampOn) {
    lampElem.src = "../img/white_lamp.png";
    btnElem.classList.replace("btn-on", "btn-off");
    btnElem.innerHTML = "Accendi la lampadina";
    isLampOn = false;
  } else { 
    lampElem.src = "../img/yellow_lamp.png";
    btnElem.classList.replace("btn-off", "btn-on");
    btnElem.innerHTML = "Spegni la lampadina";
    isLampOn = true;
  }
});
