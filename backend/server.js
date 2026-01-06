const express = require('express')
require('dotenv').config()
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser');
// console.log(process.env.MONGO_URI); // To verify that the environment variable is loaded    
const dbName = "Pgen"
const app = express()
const port = 3000
const cors = require('cors');
app.use(cors());

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

app.use(bodyparser.json());

client.connect();
console.log("Connected successfully to server");

// get all the passwords
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const Collection = db.collection('passwords'); 
    const findResult = await Collection.find({}).toArray();
  res.json(findResult)
})


//save a passsword
app.post('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const Collection = db.collection('passwords'); 
    const findResult = await Collection.insertOne(password);
  res.send({success: true, result: findResult})
})


//delete a passsword by id
app.delete('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const Collection = db.collection('passwords'); 
    const findResult = await Collection.deleteOne(password);
  res.send({success: true, result: findResult})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
