const Cart = require('../models/Cart');

const createCartService = async (items = []) => Cart.create({ items });

const getCartService = async (id) => {
  const cart = await Cart.findById(id).populate('items.product');

  if (!cart) {
    const error = new Error('Cart not found');
    error.statusCode = 404;
    throw error;
  }

  return cart;
};

const addItemToCartService = async (id, data) => {
  const cart = await Cart.findById(id);

  if (!cart) {
    const error = new Error('Cart not found');
    error.statusCode = 404;
    throw error;
  }

  cart.items.push(data);
  await cart.save();
  return cart;
};

const removeItemFromCartService = async (cartId, itemId) => {
  const cart = await Cart.findById(cartId);

  if (!cart) {
    const error = new Error('Cart not found');
    error.statusCode = 404;
    throw error;
  }

  const itemExists = cart.items.some((item) => item._id.toString() === itemId);

  if (!itemExists) {
    const error = new Error('Cart item not found');
    error.statusCode = 404;
    throw error;
  }

  cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
  await cart.save();

  return cart;
};

module.exports = {
  createCartService,
  getCartService,
  addItemToCartService,
  removeItemFromCartService,
};
