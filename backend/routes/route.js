/*(routes): Definición de rutas
-Aquí se define qué endpoint existe y qué controlador lo maneja.
-URLs (/users, /login, etc.)
-Métodos HTTP (GET, POST, PUT, DELETE)*/
const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const auth = require("../middlewares/auth")
const connectDB = require("../models/model")


//el app no se tramsporta, esto si
const router = express.Router()

const SECRET_KEY = process.env.JWT_SECRET;

//register
router.post("/register", async (req, res) => {
    const User = await connectDB()

    const hash = await bcrypt.hash(req.body.password, 8)
    
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
    }

    //email + password
    await User.insertOne({
        email: req.body.email,
        password: hash
    })

    res.json({ message: "successful register" })
    /*await User.save()*/ //ya tengo .insertOne
})

//login
router.post("/login", async(req, res) => {
    const User = await connectDB()
    //buscar usuario
    const user = await User.findOne({ email: req.body.email })//base de datos  ({email:req.body.email})

    if (!user)
        return res.status(400).json({message: "user invalid"})

    //comparar password
    const correct = await bcrypt.compare(req.body.password, user.password)

    //responde OK o ERROR
    if (!correct)
        return res.status(400).json({message: "password invalid"})

    const token = jwt.sign(
        {id: user._id, email: user.email},
        SECRET_KEY,
        {expiresIn: "1h"}
    )

    return res.status(200).json({
        message: "login done",
        token: token
    })
})

//ruta protegida
router.get("/perfil", auth, (req, res) => {
    res.json({
        message: "access granted",
        user: req.user
    })
})

module.exports = router















