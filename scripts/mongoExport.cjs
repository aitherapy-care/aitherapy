const { MongoClient } = require('mongodb');
const fs = require('fs');

async function exportMongoData() {
  const client = await MongoClient.connect(
    'mongodb+srv://dev:ZcS30BXtcsCWZy23@ait-initial.fkxfz.mongodb.net/users?retryWrites=true&w=majority&appName=ait-initial',
  );
  const db = client.db();
  const summaries = await db.collection('summaries').find({}).toArray();
  const usages = await db.collection('usages').find({}).toArray();

  fs.writeFileSync(
    './scripts/summaries.json',
    JSON.stringify(summaries, null, 2),
  );
  fs.writeFileSync('./scripts/usages.json', JSON.stringify(usages, null, 2));
  await client.close();
}

exportMongoData();
