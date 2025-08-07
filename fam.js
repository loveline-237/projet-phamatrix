const prenom=document.getElementById("prenom");
const nom=document.getElementById("nom");
const email=document.getElementById("email");
const tel=document.getElementById("tel");
const localisation=document.getElementById("localisation");
const papa11=document.getElementById("papa11");
const papa2=document.getElementById("papa2");
var error;
const affiche=document.querySelector(".s'inscrire")
papa2.addEventListener("click" ,function (e) {
     e.preventDefault()
    if (nom.value.length >=3) {
        alert("bon nom")
    }
    else{
        affiche.innerHTML="le nom doit avoir au moins 3 caracteres"
}
   if (prenom.value.length >=3) {
        alert("bon nom")
    }
    else{
        affiche.innerHTML="le prenom doit avoir au moins 3 caracteres"
})