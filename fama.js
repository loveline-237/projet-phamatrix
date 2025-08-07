document.getElementById("formulaire").addEventListener("submit",function(event){
let est_valide =true;

const nom= document.getElementById("nom").value;
const spanNom= document.getElementById("erreurNom")
if (nom.trim() ==="") {
    document.getElementById("erreurNom").textContent="le champ ne doit pas etre vide"
    est_valide=false
} else{
    Document.getElementById("erreurNom").textContent= " ",
}
})