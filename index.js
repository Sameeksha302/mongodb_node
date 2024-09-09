const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1';
const client = new MongoClient(uri);

const main = async () => {
    try {
        await client.connect();

        const db = client.db('shop');  // Corrected the syntax for dbName
        const collection = db.collection('products');  // Corrected the syntax for collection name

        const data = await collection.find({ price: { $gt: 1200 } }).toArray();  // Added parentheses to `toArray`
        console.log(data);

        return 'done';
    } catch (e) {
        console.error(e);
        throw e;
    } finally {
        await client.close();  // Ensured client is closed properly
    }
};

main()
    .then(console.log)
    .catch(e => console.error(e));
