const express = require ("express");
const app = express();

const path = require("path");

const MongoClient = require("mongodb").MongoClient;

const PORT = 3000;
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})

const MONGO_URL = "mongodb://subrat_sethi:subha_2003@localhost:27017/?authSource=admin";

const client = new MongoClient(MONGO_URL);


app.get("/getusers",async(req,res)=>{
    await client.connect(URL);
    console.log("connection successful to server");


    const db = client.db("mysampledb");
    const data = await db.collection('users').find({}).toArray();

    client.close();
    res.send(data);
});



app.post("/adduser", async(req,res)=>{
    const userobj = req.body;
    await client.connect(URL);
    console.log("connected to server success");

    const db = client.db("mysampledb");
    const data = await db.collection('users').insertOne(userobj);

    console.log(data);
    console.log("data inserted successfully");

    client.close();


});

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
})