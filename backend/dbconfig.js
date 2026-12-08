const { MongoClient } = require("mongodb");

const url="mongodb://localhost:27017"
const dbName="node-project";
const collectionName = "todo";
const client = new MongoClient(url)
const connection=async()=>{
    const connect = await client.connect();
    return connect.db(dbName)
}

module.exports = { collectionName, connection };