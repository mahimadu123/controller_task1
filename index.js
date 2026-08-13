const express = require('express');
const app = express();

app.use(express.json());

const productRoutes = require('./routes/productRoutes');

app.use("/products", productRoutes);

app.listen(4000, function () {
    console.log("Server started on port 4000");
});