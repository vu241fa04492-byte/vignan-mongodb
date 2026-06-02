use ("ecommerce");
db.products.find()//find all documents
db.products.find().pretty()//pretty print
db.products.find({ category: "Electronics" })//filter by field
//using comparision operators
db.products.find({ price: { $gt: 1000 } }) // greater than 1000
db.products.find({ price: { $gte: 1000, $lte: 50000 } })
//logical operators
db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })
db.products.find({}, { name: 1, price: 1, _id: 0 })//projection
db.products.find().sort({ price: -1 }).limit(2)//sorting and limiting

