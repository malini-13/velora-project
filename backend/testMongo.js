const { MongoClient } = require('mongodb');
require('dotenv').config();

async function run() {
  try {
    const client = new MongoClient(process.env.MONGO_URI); // no extra options needed

    await client.connect();
    console.log("✅ Connected successfully to MongoDB Atlas");

    // Optional: list databases
    const databasesList = await client.db().admin().listDatabases();
    console.log("Databases:");
    databasesList.databases.forEach(db => console.log(` - ${db.name}`));

    await client.close();
  } catch (err) {
    console.error("❌ Connection failed:", err);
  }
}

run();
