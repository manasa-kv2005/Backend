import express from "express";
import cors from "cors"
import mongoConnection from "./Db.js";
import expenseRouter from "./routes/expenseRouter.js"
const app =express();
// middleware
app.use(express.json())
app.use(cors())

mongoConnection();

app.get('/test',(req,res)=>{
res.send("Hi iam backend")
})

const Port=7000;
app.use('/expense',expenseRouter);

app.listen(Port,()=>{
    console.log("bachend is running on the port",+Port)
})