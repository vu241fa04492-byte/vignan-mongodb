use ("ecommerce");
db.contacts.deleteOne({ name: "Alice" })//delete one
db.orders.deleteMany({ status: "Delivered" })//delete many
