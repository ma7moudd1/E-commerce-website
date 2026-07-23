const express = require('express');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productsController');
const authorizeRole = require('../middleware/roleAuth');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', authorizeRole(['admin']), createProduct);
router.put('/:id', authorizeRole(['admin']), updateProduct);
router.delete('/:id', authorizeRole(['admin']), deleteProduct);

module.exports = router;
