import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_KEY = "CART";

export const getCart = async () => {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveCart = async (cart) => {
  await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const addToCart = async (item) => {
  const cart = await getCart();
  const index = cart.findIndex(i => i.id === item.id);

  if (index !== -1) {
    cart[index].quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  await saveCart(cart);
};

export const updateQuantity = async (id, type) => {
  let cart = await getCart();

  cart = cart.map(item => {
    if (item.id === id) {
      item.quantity += type === "inc" ? 1 : -1;
    }
    return item;
  }).filter(item => item.quantity > 0);

  await saveCart(cart);
};