

//Lorsque je clique sur le bouton réveler
//Chercher le bouton
let btn = document.getElementById("btn")
//j'écoute le click du bouton
btn.addEventListener("click", () => {
    //Je génère un nombre aléatoire
    let id = Math.floor((Math.random() * 1025) + 1)
    //Puis j'appel l'api avec la bonne url

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        //Alors
        .then(rep => {
            //transforme ce que tu as lut en un objet exploitable
            return rep.json()
        })
        ///Alors
        .then(data => {
            console.log(data)
            affichePokemon(data)
        })
})


/*----Fonction d'affichage----*/

//Rôle: affiche dans la card info du pokemon
//Paramètre: pokemon
//retour: Rien

function affichePokemon(pokemon) {
    //je récupère la balise div avec l'id pokemon-card
    let carte = document.querySelector(".pokemon-card")
    //remettre la section à 0
    carte.innerHTML = ""
    //Je construit le template en injectant la donnée
    let template = `<img src="${pokemon.sprites.other.dream_world.front_default}" alt=""/>
        <h2>${pokemon.name}</h2>`
    //Je l'envoie dans la card là où je souhaite l'afficher
    //Je rajoute le template dans la div
    carte.innerHTML = template
}

/*------------------------------*/