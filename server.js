require("dotenv").config();//siempre arriba de express

const express = require('express');
//Si abres el index.html directamente desde el navegador (file://), tendrás errores de CORS. Necesitas instalar y configurar CORS en el servidor.
const path = require("path")
const cors = require('cors'); 
const app = express();

const router = require("./backend/routes/route")
const connectDB = require("./backend/models/model")// CORREGIDO: estaba importando de route.js en vez de model.js


const PORT = process.env.PORT;

app.use(cors())
app.use(express.json())

app.use(express.static(path.join(__dirname)))//servir archivos estaticos (HTML, CSS, JS)
app.use("/frontend/index", express.static(path.join(__dirname, "frontend")))

app.use(router)

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"))
})

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`server run done ${PORT}`)
        })
    })
    .catch(err => {
        console.error("error connecting to MongoDB", err)
        process.exit(1)
    })