async function PegaPokemon() {
    // Número aleatório de Pokémon
    const numero = Math.floor(Math.random() * (898 - 1) + 1);

    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`);
    
    const resultadoSpan = document.getElementById("resultado");
    const imagem = document.getElementById("imagemPokemon");
  
    if(resposta.status == 200){
        const objeto = await resposta.json();
        
        // Nome do Pokémon
        resultadoSpan.innerHTML = objeto.name.toUpperCase();
        
        // Sprite oficial
        imagem.src = objeto.sprites.other["official-artwork"].front_default;
    }
}