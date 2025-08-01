import jwt from "jsonwebtoken"
import dotenv from "dotenv"

export default function auth(req, res, next){
    const token = req.body.token;

    if(!token) return res.status(401).json({
        message : "Access Denied"
    });

    try{
        const {user} = jwt.verify(token, process.env.JWT_PASSWORD);
        req.body.username = user;
        next();
    }catch(error){
        return res.status(401).json({
            message : "Access Denied"
        });
    }

}