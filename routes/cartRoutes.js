const express = require('express');
const { createCart, getCart, addItemToCart } = require('../controllers/cartController');

const router = express.Router();

router.post('/', createCart);
router.get('/:id', getCart);
router.post('/:id/items', addItemToCart);

module.exports = router;
