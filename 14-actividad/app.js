const { } = require("./plugins")

const { getProductById } = require("./axios")

getProductById(2)
.then((product) => console.log({ product }))
.catch((err) => console.log("Por favor intente de nuevo"))
.finally(() => console.log("Finalizamos"))