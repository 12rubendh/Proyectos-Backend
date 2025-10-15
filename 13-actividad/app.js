const {} = require ("./plugins")

const { getPokemonById, } = require("./async-await-PatronAdaptador")

getPokemonById(8)
.then((pokemon) => console.log({ pokemon }))
.catch((err) => console.log("Por favor intente de nuevo"))
.finally(() => console.log("Finalizamos"))