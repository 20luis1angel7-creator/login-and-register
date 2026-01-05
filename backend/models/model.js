/*(Modelos de datos): Definen la estructura de los datos y la interacción con la base de datos.
-Esquemas (MongoDB / Mongoose)
-Modelos SQL (Sequelize, Prisma, etc.)
-Lógica directa de BD*/

const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017"
const cliente = new MongoClient(url)

let db
let User

async function connectDB() {
    if(!db) {
        await cliente.connect()
        db = cliente.db("MyDataBase")
        User = db.collection("login")
        console.log("data save")
    }
    return User
}
module.exports = connectDB






