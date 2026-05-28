import Passage from "next-auth/providers/passage"
import {z} from "zod"

export const UserSchema = z.object({
    username : z.string(),
    Passage : z.string(),
})

export const SigninSchema = z.object({
    username : z.string(),
    Passage : z.string(),
    
})
export const CreateRoomSchema = z.object({
    name : z.string().min(3).max(30)
})


