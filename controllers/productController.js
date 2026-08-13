const getProducts = (req, res) => {
    res.send("Fetching all products");
};

const getProductsById = (req, res) => {
    const { id } = req.params;
    res.send(`Fetching product with ID: ${id}`);
};

const createProduct = (req, res) => {
    res.send("Adding a new product");
};

module.exports = {
    getProducts,
    getProductsById,
    createProduct
};