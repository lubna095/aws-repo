require("dotenv/config");
const express = require("express");
const userRoute = require("./routers/user.routers");
const {connectMongoDb} =require("./db/connection")

const app = express();
const PORT = process.env.PORT || 2002;

//------------------------------------- mongodb connection
connectMongoDb(process.env.MONGODB_URL)


// -------------------------middleware
app.use(express.json());


// ---------------------------routes

app.get("/", (req,res)=>{
   res.status(200).send("health check passed: server is is active")});

app.use("/user", userRoute);


// -------------------------------------------------------------Expose PORT
app.listen(PORT, ()=>{console.log(`server is up and running port:${PORT}`)});