import express from "express"
import cors from "cors"
import auth from "./authMiddleware.js"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import client from "./redisClient.js"
const app = express()

const PORT = 3000
app.use(cors())
dotenv.config()

app.use(express.json());
app.post("/heartbit", auth, async (req, res) => {
    const username = req.body.username;
    await client.set(`online:${username}` , '1', {EX : 30});
    return res.status(200).json({
        message : "User status updated to online"
    });
});

app.post("/get-online-users", auth, async (req, res) => {
    const keys = await client.keys('online:*');
    const onlineUsers = keys.map((key) => {
        return key.split(':')[1];
    });

    return res.status(200).json({
        message : "success",
        users : onlineUsers
    });
});

app.post("/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // if(username == "vivek" && password == "vivek%123"){
        const token = jwt.sign({user : username},  process.env.JWT_PASSWORD);
        return res.status(200).json({
            message : "User Logged in sucessfully",
            token : token
        })
    // }else{
    //     return res.status(401).json({
    //         message : "Unathorized User"
    //     });
    // }
})

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})