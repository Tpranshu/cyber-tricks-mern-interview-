import express from "express"
import cors from "cors"


import { router } from "./crud_root"
import { userLogin, userSignup } from "./user"
import { authenticationUser } from "./auth"

import dotenv from "dotenv"
dotenv.config()

const app = express()
app.use(cors({
    origin: "http://localhost:3000",
    Credential: true
    // frontend origin

}))

const PORT = process.env.PORT | 8008

app.use(express.json())

// product
app.use("/api", router)

// for user
app.use("/api/sign-up", userSignup)
app.use("/api/login",authenticationUser, userLogin)

app.listen(PORT, ()=>{
    console.log(   `serevr is running at the port ${PORT}`)
})


