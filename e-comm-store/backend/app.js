const expres = require("express");
const mongoos = require("mongoose");
const cors = require("cors");
const app = expres();
const port = 3000;
app.use(cors())
app.use(expres.json())
const categoryRoute = require("./routes/category")
const brandRoute = require("./routes/brand")
const prodRoute = require("./routes/product")
app.use("/category",categoryRoute);//Middleware
app.use("/brand",brandRoute)
app.use("/product",prodRoute)


app.listen(port,()=>{
    console.log("Server is running on prot ",port);
})

app.get("/",(req, res)=>{
    res.send("Backend app is running....");
})

async function connectDB(){
   await mongoos.connect("mongodb://localhost:27017", {
    dbName: "e-comm-store-db"
   });
   console.log("MongoDB connected-->");
}

connectDB().catch((err)=>{
    console.log("error occured");
})

