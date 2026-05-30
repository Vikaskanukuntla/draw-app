import express from "express";
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from "@repo/backend-common/config";
import { middleware } from "./middleware";
import {UserSchema , SigninSchema , CreateRoomSchema} from "@repo/common/types";
import { prismaClient } from "@repo/db/client";
const app = express();

app.post("\signup" , async (req , res) => {
    const parsedData = UserSchema.safeParse(req.body)
    if(!parsedData.success){
        res.json({
            message : "incorrect inputs"
        })
        return;
    }
    try{
        await prismaClient.user.create({
    
            data : {
                email : parsedData.data?.username,
                password : parsedData.data.password,
                name : parsedData.data.name
            }
        })
    
        res.json({
            userId : 123
        })
    }catch(e){
        return res.status(411).json({
            messagae : "user already exist on this username"
        })
    }

})
app.post("\signin" , (req , res) => {
    const data = SigninSchema.safeParse(req.body)
    if(!data.success){
        res.json({
            message : "incorrect inputs"
        })
        return;
    }
    
    const userId = 1;
    const token = jwt.sign({
        userId
    }, JWT_SECRET)
    
    res.json({token})
})

app.post("room" ,middleware , (req , res) => {
    const data = CreateRoomSchema.safeParse(req.body)
    if(!data.success){
        res.json({
            message : "incorrect inputs"
        })
        return;
    }

    res.json({
        roomId : 123
    })
    
})


app.listen(3001)