function esperar(ms){
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function ejemploAsync() {
    console.log("Inicio de la funcion...")
    await esperar(2000);
    console.log("Han pasado 2 segundos")
}

ejemploAsync();