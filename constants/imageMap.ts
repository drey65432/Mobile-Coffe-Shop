
export const IMAGE_MAP: { [key: string]: any } = {
  'espresso.jpg': require('../assets/images/menu/espresso.jpg'),
  'cappuccino.jpg': require('../assets/images/menu/cappuccino.jpg'),
  'latte.jpg': require('../assets/images/menu/latte.jpg'),
  'americano.jpg': require('../assets/images/menu/americano.jpg'),
  'mocha.jpg': require('../assets/images/menu/mocha.jpg'),
  'frappuccino.jpg': require('../assets/images/menu/frappuccino.jpg'),
  'cold-brew.jpg': require('../assets/images/menu/cold-brew.jpg'),
  'iced-latte.jpg': require('../assets/images/menu/iced-latte.jpg'),
  'matcha-latte.jpg': require('../assets/images/menu/matcha-latte.jpg'),
  'chocolate.jpg': require('../assets/images/menu/chocolate.jpg'),
  'lemon-tea.jpg': require('../assets/images/menu/lemon-tea.jpg'),
  'milkshake.jpg': require('../assets/images/menu/milkshake.jpg'),
  'croissant.jpg': require('../assets/images/menu/croissant.jpg'),
  'sandwich.jpg': require('../assets/images/menu/sandwich.jpg'),
  'cake.jpg': require('../assets/images/menu/cake.jpg'),
  'donut.jpg': require('../assets/images/menu/donut.jpg'),
};

export const getMenuImage = (imageName: string) => {
  return IMAGE_MAP[imageName] || IMAGE_MAP['espresso.jpg']; 
};