const express=require('express')
const cors = require("cors");
const app=express()
const port = 5000
const mongoDB=require("./db")
mongoDB();



app.use(cors({
  origin: "http://localhost:3000",  // frontend URL (use HTTP, not HTTPS)
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));



app.use((req,res,next)=>{
    res.setHeader("Access-Control-Allow-Origin","http://localhost:3000");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin,X-Requested-With,Content-Type,Accept"
    );
    next();
})

app.get('/',(req,res)=>{
    res.send('hello world!')
})

app.use(express.json())
app.use('/api',require("./Routes/CreateUser"));
app.use('/api',require("./Routes/DisplayData"));
app.use('/api',require("./Routes/OrderData"));


app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`)
})