import express from 'express'
import cors from 'cors'

const data = ["poeyto","frut","tomeyto"]

const app = express()
app.use(cors())

app.get("/api/status",(req,res)=>{
    res.json(data)
})

app.listen(3000,()=>{
    console.log("server run");
})