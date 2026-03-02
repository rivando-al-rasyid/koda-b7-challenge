url = "https://pokeapi.co/api/v2/pokemon?limit=10"
(async () => {
      try {
        const respon = await fetch(url);
        const dataPokemon = await respon.json();

        let nameArray = [];
        for(let i = 0; i < dataPokemon.results.length;i++) {
            let result = dataPokemon.results[i].name;
             const responUrl = await fetch(dataPokemon.results[i].url);
             const dataUrl = await responUrl.json()
             const namaAbility = []
             let namaAbilities = dataUrl.abilities;
                for(let i = 0; i < namaAbilities.length;i++) {
                    let ability = namaAbilities[i].ability.name;
                    namaAbility.push(ability);
                };
            nameArray.push({nama: result, abilities:namaAbility});

        }
      console.log(nameArray);
    }catch (error){
        console.error(`${error}`)};

})()
