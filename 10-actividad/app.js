/*const getPokemonById = require("./promises.js");
getPokemonById(4);*/

const getPokemonById = require("./promises.js");
getPokemonById(150)
  .then((pokemon) => console.log({ pokemon }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos"));