const express = require('express');
const {
  createCart,
  getCart,
  addItemToCart,
  removeItemFromCart,
} = require('../controllers/cartController');
const authorizeRole = require('../middleware/roleAuth');

const router = express.Router();

router.post('/', authorizeRole(['shopper', 'admin']), createCart);
router.get('/:id', authorizeRole(['shopper', 'admin']), getCart);
router.post('/:id/items', authorizeRole(['shopper', 'admin']), addItemToCart);
router.delete('/:id/items/:itemId', authorizeRole(['shopper', 'admin']), removeItemFromCart);

module.exports = router;
