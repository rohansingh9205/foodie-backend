const Product = require("../models/Product");

// CREATE
const createProduct = async (req, res) => {
  const product = await Product.create(req.body);

  res.json(product);
};

// READ ALL
const getProducts = async (req, res) => {
  const products = await Product.find();

  res.json(products);
};

// READ ONE
const getSingleProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  res.json(product);
};

// UPDATE
const updateProduct = async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};

// DELETE
const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted",
  });
};

module.exports = {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};