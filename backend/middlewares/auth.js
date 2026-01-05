/*(Middlewares): Funciones que se ejecutan antes de llegar al controlador. Se usan para:
-Autenticación (JWT)
-Validaciones
-Manejo de errores
-Logs
-Permisos*/

const jwt = require("jsonwebtoken")
const SECRET_KEY = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({message: "token missing"})
    }
     const token = authHeader.split(" ")[1];//Bearer TOKEN

     try{
        const decoded = jwt.verify(token, SECRET_KEY)
        req.user = decoded //guardamos el usuario
        next()
     }catch{
        res.status(401).json({ message: "invalid token"})
     }
}









