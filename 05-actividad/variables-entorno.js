import dotenv from "dotenv";
dotenv.config();

const user = process.env.USER;
const password = process.env.PASSWORD;
const port = process.env.PORT;

console.log("Usuario:", user);
console.log("Contraseña:", password);
console.log(`Servidor corriendo en el puerto ${port}`);

const nodeEnv = process.env.NODE_ENV || "development";

if (nodeEnv === "production") {
  console.log("Production optimizations enabled");
} else {
  console.log(`Running in ${nodeEnv} mode`);
}