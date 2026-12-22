//Import express
const express = require("express");
const app = express();

app.use(express.json());

//Port
const PORT = 3001;

app.get('/', (req, res) => {
    res.send ('API is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
});


//In-Memory Storage
let allProducts = [];

//create a product
app.post('/newProduct', (req, res) => {
  const newProduct = {
    id: allProducts.length + 1,
    name: String(req.body.name),
    price: Number(req.body.price),
    inStock: Number(req.body.inStock)
  }

if (!req.body) {
    return res.status(400), json ({message: 'Send a JSON  body'});
}

  allProducts.push(newProduct);
  return res.status(200).json({message: "Products succesafully created!", product: newProduct}); 
});


//Get Product by Id
app.get('/getById/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);

  const product = allProducts.find(p => p.id == productId);

  if (product != null) {
    return res.status(200).json({ product: product });
  }

  return res.status(404).send("product not found");
});


//Get all products
app.get('/allProducts', (req, res) => {
  if (allProducts != null) {
    return res.status(200).json({
      message: "Products retrieved successfully",
      products: allProducts
    });
  }
  return res.status(404).send("No Product present");
});


//update a product
app.put('/updateProduct/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);

  const product = allProducts.find(p => p.id == productId);

  if (!product) {
    return res.status(404).json ({message: 'Product not found'});
  }

  const {name, price, inStock} = req.body || {};
  product.price = req.body.price ?? product.price;
  product.name = req.body.name ?? product.name;
  product.inStock = req.body.inStock ?? product.inStock;

  return res.status(200).json({
    message: "Product updated successfully",
    product: product
  });
});


//Delete a Product
app.delete('/deleteProduct/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);

  const product = allProducts.findIndex(p => p.id == productId);

  if (product == -1) {
    return res.status(404).send("Product not found");
  }

  const deletedProduct = allProducts.splice(product, -1)[0];

  return res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct
  });
});


