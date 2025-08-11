const express = require('express');
const app = express();

app.use(express.json());

// Données en mémoire
let products = [
  { id: 1, name: "Chaise", price: 25.5 },
  { id: 2, name: "Table", price: 150 }
];

// Route racine
app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API de gestion des produits');
});

// GET /products - Liste tous les produits
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/:id - Récupère un produit par id
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
  res.json(product);
});

// POST /products - Crée un nouveau produit
app.post('/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Modifie un produit
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Produit non trouvé' });

  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;

  res.json(product);
});

// DELETE /products/:id - Supprime un produit
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Produit non trouvé' });

  products.splice(index, 1);
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
