/*----Utiliser le bouton pour lancer une carte aléatoire---- */

//Lorsque je clique sur le bouton réveler affiche une carte aléatoire et rajoute +1 au score
let count = Number(localStorage.getItem("pokemonScore")) || 0;
//Chercher le bouton
let btn = document.getElementById("btn")
let counter = document.getElementById("counter"); // à adapter selon l'id de votre élément HTML
counter.innerHTML = `Point ${count}`;
//j'écoute le click du bouton
btn.addEventListener("click", () => {
    //Je génère un nombre aléatoire
    let id = Math.floor((Math.random() * 1025) + 1)

    count++
    counter.innerHTML=`Point ${count}`

    // Sauvegarder le score mis à jour
    localStorage.setItem("pokemonScore", count);

    //Puis j'appel l'api avec la bonne url

    fetch(`https://tyradex.app/api/v1/pokemon/${id}`)
        //Alors
        .then(rep => {
            //transforme ce que tu as lut en un objet exploitable
            return rep.json()
        })
        ///Alors
        .then(data => {
            console.log(data)
            affichePokedex(data)
        })
})
/*-------------------------------------------------------- */

/*----Reset les points----*/

let resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", () => {
  count = 0;
  counter.innerHTML = `Point ${count}`;
  localStorage.removeItem("pokemonScore");
});

/*----Fonction d'affichage----*/

//Rôle: affiche dans la card info du pokemon
//Paramètre: pokemon
//retour: Rien

function affichePokedex(pokemon) {
    //je récupère la balise div avec l'id pokemon-card
    let carte = document.querySelector(".pokemon-card")
    //remettre la section à 0
    carte.innerHTML = ""
    //Je construit le template en injectant la donnée
    let template = `<img src="${pokemon.sprites.regular}" alt=""/>
        <h2>${pokemon.name.fr}</h2>`
    //Je l'envoie dans la card là où je souhaite l'afficher
    //Je rajoute le template dans la div
    carte.innerHTML = template
}

/*------------------------------*/
