function step(nombre, tiempo) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${nombre} completado`)
            resolve()
        }, tiempo)
    })
}

async function ejecutarPasos() {
    await step("Paso 1", 1000)
    await step("Paso 2", 1000)
    await step("Paso 3", 1000)
    console.log("Todos los pasos completados con async/await");
}

ejecutarPasos();