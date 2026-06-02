// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('ecommerce');

// Create a new document in the collection.
//db.getCollection('products').insertOne({

//});
//db.products.find({ category: "Electronics" })//filter by field
//using comparision operators
//db.products.find({ price: { $gt: 1000 } }) // greater than 1000
//db.products.find({ price: { $gte: 1000, $lte: 50000 } })
//db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })//logical operators
//db.products.find({}, { name: 1, price: 1, _id: 0 })//projection
//db.products.find().sort({ price: -1 }).limit(2)//sorting and limiting
//db.products.updateOne(
//{ name: "Wireless Mouse" },
//{ $set: { price: 899 } }
//)//update one
//db.products.updateMany(
//{ category: "Electronics" },
//{ $inc: { stock: 10 } }
//)//update many

