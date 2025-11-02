let div = document.getElementById('pokemon')
document.addEventListener('DOMContentLoaded', function(){

    fetch('https://pokeapi.co/api/v2/pokemon?limit=20').then(data => data.json()).then(response => {
        data = response
        console.log(data.results)

        data.results.forEach(element => {
           let pokemon =  element

           console.log(pokemon.url)

           fetch(pokemon.url).then(data => data.json()).then(response => {
            response

              let habilidadesPokemon = response.abilities.map(ability => {
                return ability.ability.name
            });
            console.log(response.sprites.front_default, response.name, habilidadesPokemon)
            
            let namePokemon = response.name
            let src = response.sprites.front_default
            let habilidades = habilidadesPokemon

        div.innerHTML += `
            <div class="card">
                <h2>${namePokemon}</h2>
                <img src="${src}"/>
                <p><strong>Habilidades:</strong> ${habilidades}</p>
            </div>
        `

           })
        });


    })
    
})



