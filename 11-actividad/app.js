const { getPokemonById } = require("./async-await")

getPokemonById(6)
.then((pokemon) => console.log({ pokemon }))
.catch((err) => console.log("Por favor inente de nuevo"))
.finally(() => console.log("Finalizamos"));