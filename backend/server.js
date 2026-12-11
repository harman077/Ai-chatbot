import express from "express"
import cors from "cors"
import { aiAnswer } from "./controller.js"

const app=express()
app.use(cors())
app.use(express.json())


app.post("/prompt",aiAnswer)

app.listen(4000,()=>{
    console.log("server connected ");
    
})