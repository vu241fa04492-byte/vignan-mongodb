use ("ecommerce");
//update one
db.products.updateOne(
{ name: "Wireless Mouse" },
{ $set: { price: 899 } }
)
//update many
db.products.updateMany(
{ category: "Electronics" },
{ $inc: { stock: 10 } }
)
//Using $push to Add to Arrays
db.products.updateOne(
{ name: "Wireless Mouse" },
{ $push: { tags: "new" } }
)
