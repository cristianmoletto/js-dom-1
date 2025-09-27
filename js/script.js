// seleziono la lampadina
const lampElem = document.getElementById("lamp");

// seleziono il bottone
const btnElem = document.getElementById("btn");

// event listener al bottone
btnElem.addEventListener("click", function () {

    // verifico che ci sia presente la parola Accendi nel bottone
  if (document.getElementById("btn").getHTML().includes("Accendi")) {
    lampElem.src = "../img/yellow_lamp.png";
    btnElem.classList.replace("btn-off", "btn-on");
    btnElem.innerHTML = "Spegni la lampadina";
  } else { 
    lampElem.src = "../img/white_lamp.png";
    btnElem.classList.replace("btn-on", "btn-off");
    btnElem.innerHTML = "Accendi la lampadina";
  }
});
