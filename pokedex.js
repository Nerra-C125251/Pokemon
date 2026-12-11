
fetch("https://tyradex.app/api/v1/pokemon")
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
/*----Fonction affichage---*/
//Afficher les 1025 cartes pokemon

//Rôle: affiche dans le document les pokemons
//parametre: pokemons
//retour: rien
function affichePokemon(pokemons){
    let section=document.getElementById("lesPokemons")
    let liste = Array.isArray(pokemons) ? pokemons : [pokemons];
liste.forEach(pokemon=>{
    let type1 = pokemon.types?.[0]?.name ?? "";
    let type2 = pokemon.types?.[1]?.name ?? "";
    let sprite = pokemon.sprites?.regular ?? "";
    let template= `<div class="pokemon-card flex gap32">
            <img src="${pokemon.sprites.regular}" alt="">
            <h3>${pokemon.name.fr}</h3>
            <div class="flex">
            <div class="btn"><p>${type1}</p></div><div class="btn"><p>${type2}</p></div>
            </div>
        </div>`
        section.innerHTML += template
})
}


