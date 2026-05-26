//Dette er fra en tutorial på YouTube: "Awesome contact form using HTML & CSS & JavaScript" fra kanalen, True Coder

//Test for at se om det virkede
console.log("Det virker!");

const inputs = document.querySelectorAll(".input");

function focusFunc() {
  let parent = this.parentNode;
  parent.classList.add("focus");
}

function blurFunc() {
  let parent = this.parentNode;
  if (this.value == "") {
    parent.classList.remove("focus");
  }
}

inputs.forEach((input) => {
  input.addEventListener("focus", focusFunc);
  input.addEventListener("blur", blurFunc);
});

//Denne JS kode giver en "focus" effekt efter når man klikker i felterne,
//hvis felterne er tomme forsvinder effekterene.
//"focus" er en klasse der bruges til at ændre sit design i CSS, som for eksempel farver.
