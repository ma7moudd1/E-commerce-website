const {
  createCartService,
  getCartService,
  addItemToCartService,
  removeItemFromCartService,
} = require('../services/cartService');

const createCart = async (req, res, next) => {
  try {
    const cart = await createCartService(req.body.items || []);
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
};

const getCart = async (req, res, next) => {
  try {
    const cart = await getCartService(req.params.id);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const addItemToCart = async (req, res, next) => {
  try {
    const cart = await addItemToCartService(req.params.id, req.body);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const removeItemFromCart = async (req, res, next) => {
  try {
    const cart = await removeItemFromCartService(req.params.id, req.params.itemId);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCart,
  getCart,
  addItemToCart,
  removeItemFromCart,
};
