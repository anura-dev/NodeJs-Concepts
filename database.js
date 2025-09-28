const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://mongo_db_user:k6JEkvEK64SDp1jN@practicenode.yezgkfa.mongodb.net/";

const client = new MongoClient(url);
const dbName = "Test";

async function main() {
  let result = await client.connect();
  console.log("Connected successfully to server");
  let db = result.db(dbName);
  let collection = db.collection("users");

  //return response;

  //insert a document
  //   const insertResult = await collection.insertMany([
  //     {
  //       first_name: "Prashika",
  //       last_name: "Mohniya",
  //       city: "Agra",
  //       country: "India",
  //     },
  //   ]);
  //   console.log("Inserted documents =>", insertResult);

  //count the documents
  let count = await collection.countDocuments();
  console.log("Total documents::", count);

  //count one document
  let countOne = await collection.countDocuments({ first_name: "Prashika" });
  console.log("Count of one document::", countOne);

  //find all documents with first_name Prashika
  let findOne = await collection.find({ first_name: "Prashika" }).toArray();
  console.log("Find one document::", findOne);

  //update one document
  let updateOne = await collection.updateOne(
    { first_name: "Prashika" },
    { $set: { first_name: "Nirvika" } }
  );
  console.log("Update one document::", updateOne);

  //read all the documents in the collection
  let response = await collection.find({}).toArray();
  console.log("Final documents::", response);

  return "done";
}

main()
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => client.close());
