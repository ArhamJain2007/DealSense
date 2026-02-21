export interface PricePoint {
  date: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  mrp: number;
  currentPrice: number;
  imageUrl: string;
  retailer: string;
  priceHistory: PricePoint[];
}

function generatePriceHistory(basePrice: number, volatility: number, trend: 'up' | 'down' | 'stable' | 'spike'): PricePoint[] {
  const history: PricePoint[] = [];
  const now = new Date();
  let price = basePrice;

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const noise = (Math.random() - 0.5) * volatility * 2;

    if (trend === 'up') {
      price = price + (basePrice * 0.005) + noise;
    } else if (trend === 'down') {
      price = price - (basePrice * 0.005) + noise;
    } else if (trend === 'spike') {
      if (i < 5) {
        price = basePrice * 1.35 + noise;
      } else {
        price = basePrice * (0.95 + Math.random() * 0.1) + noise;
      }
    } else {
      price = price + noise;
    }

    price = Math.max(price, basePrice * 0.6);
    price = Math.min(price, basePrice * 1.8);

    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100,
    });
  }

  return history;
}

export const products: Product[] = [
  { id: '1', name: 'Sony WH-1000XM5 Headphones', category: 'Electronics', mrp: 399.99, currentPrice: 328.00, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200', retailer: 'Amazon', priceHistory: generatePriceHistory(350, 15, 'down') },
  { id: '2', name: 'Apple MacBook Air M3', category: 'Electronics', mrp: 1299.00, currentPrice: 1149.00, imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200', retailer: 'Apple Store', priceHistory: generatePriceHistory(1200, 40, 'stable') },
  { id: '3', name: 'Samsung 65" OLED TV', category: 'Electronics', mrp: 2499.99, currentPrice: 1799.99, imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200', retailer: 'BestBuy', priceHistory: generatePriceHistory(2000, 80, 'down') },
  { id: '4', name: 'Nike Air Max 90', category: 'Footwear', mrp: 130.00, currentPrice: 119.99, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200', retailer: 'Nike', priceHistory: generatePriceHistory(125, 8, 'stable') },
  { id: '5', name: 'Dyson V15 Detect Vacuum', category: 'Home', mrp: 749.99, currentPrice: 549.99, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200', retailer: 'Dyson', priceHistory: generatePriceHistory(650, 30, 'down') },
  { id: '6', name: 'iPad Pro 12.9" M2', category: 'Electronics', mrp: 1099.00, currentPrice: 999.00, imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200', retailer: 'Amazon', priceHistory: generatePriceHistory(1050, 35, 'stable') },
  { id: '7', name: 'Bose QuietComfort Ultra', category: 'Electronics', mrp: 429.00, currentPrice: 379.00, imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200', retailer: 'Bose', priceHistory: generatePriceHistory(400, 20, 'down') },
  { id: '8', name: 'KitchenAid Stand Mixer', category: 'Home', mrp: 449.99, currentPrice: 379.99, imageUrl: 'https://images.unsplash.com/photo-1594385208974-2f8bb07ccc07?w=200', retailer: 'Williams-Sonoma', priceHistory: generatePriceHistory(420, 15, 'stable') },
  { id: '9', name: 'Lego Star Wars AT-AT', category: 'Toys', mrp: 169.99, currentPrice: 139.99, imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=200', retailer: 'Lego', priceHistory: generatePriceHistory(155, 10, 'down') },
  { id: '10', name: 'PlayStation 5 Slim', category: 'Gaming', mrp: 499.99, currentPrice: 499.99, imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=200', retailer: 'Sony', priceHistory: generatePriceHistory(499, 5, 'stable') },
  { id: '11', name: 'Canon EOS R6 Mark II', category: 'Electronics', mrp: 2499.00, currentPrice: 2199.00, imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200', retailer: 'B&H Photo', priceHistory: generatePriceHistory(2350, 60, 'down') },
  { id: '12', name: 'Adidas Ultraboost 23', category: 'Footwear', mrp: 190.00, currentPrice: 152.00, imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=200', retailer: 'Adidas', priceHistory: generatePriceHistory(175, 12, 'down') },
  { id: '13', name: 'Instant Pot Duo Plus 8Qt', category: 'Home', mrp: 139.99, currentPrice: 89.99, imageUrl: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=200', retailer: 'Amazon', priceHistory: generatePriceHistory(110, 15, 'down') },
  { id: '14', name: 'Samsung Galaxy S24 Ultra', category: 'Electronics', mrp: 1299.99, currentPrice: 1199.99, imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200', retailer: 'Samsung', priceHistory: generatePriceHistory(1250, 45, 'stable') },
  { id: '15', name: 'Herman Miller Aeron Chair', category: 'Furniture', mrp: 1395.00, currentPrice: 1195.00, imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=200', retailer: 'Herman Miller', priceHistory: generatePriceHistory(1300, 50, 'stable') },
  { id: '16', name: 'Nintendo Switch OLED', category: 'Gaming', mrp: 349.99, currentPrice: 349.99, imageUrl: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=200', retailer: 'Nintendo', priceHistory: generatePriceHistory(349, 3, 'stable') },
  { id: '17', name: 'Patagonia Nano Puff Jacket', category: 'Clothing', mrp: 239.00, currentPrice: 189.00, imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200', retailer: 'Patagonia', priceHistory: generatePriceHistory(220, 15, 'down') },
  { id: '18', name: 'Roomba j7+ Robot Vacuum', category: 'Home', mrp: 799.99, currentPrice: 599.99, imageUrl: 'https://images.unsplash.com/photo-1603618090561-412154b4bd1b?w=200', retailer: 'iRobot', priceHistory: generatePriceHistory(700, 40, 'down') },
  { id: '19', name: 'Ray-Ban Aviator Sunglasses', category: 'Accessories', mrp: 163.00, currentPrice: 163.00, imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200', retailer: 'Ray-Ban', priceHistory: generatePriceHistory(163, 2, 'stable') },
  { id: '20', name: 'Fitbit Charge 6', category: 'Electronics', mrp: 159.95, currentPrice: 129.95, imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=200', retailer: 'Fitbit', priceHistory: generatePriceHistory(145, 10, 'down') },
  { id: '21', name: 'Weber Spirit II Grill', category: 'Outdoor', mrp: 519.00, currentPrice: 449.00, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200', retailer: 'Lowes', priceHistory: generatePriceHistory(490, 25, 'down') },
  { id: '22', name: 'AirPods Pro 2nd Gen', category: 'Electronics', mrp: 249.00, currentPrice: 199.99, imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=200', retailer: 'Apple Store', priceHistory: generatePriceHistory(230, 15, 'down') },
  { id: '23', name: 'Yeti Rambler 30oz', category: 'Outdoor', mrp: 38.00, currentPrice: 38.00, imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200', retailer: 'Yeti', priceHistory: generatePriceHistory(38, 1, 'stable') },
  { id: '24', name: 'Kindle Paperwhite 2024', category: 'Electronics', mrp: 149.99, currentPrice: 129.99, imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200', retailer: 'Amazon', priceHistory: generatePriceHistory(140, 8, 'down') },
  { id: '25', name: 'Lululemon Align Leggings', category: 'Clothing', mrp: 98.00, currentPrice: 98.00, imageUrl: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=200', retailer: 'Lululemon', priceHistory: generatePriceHistory(98, 2, 'stable') },
  { id: '26', name: 'Oura Ring Gen 3', category: 'Electronics', mrp: 349.00, currentPrice: 299.00, imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200', retailer: 'Oura', priceHistory: generatePriceHistory(330, 18, 'down') },
  { id: '27', name: 'Sonos Beam Gen 2', category: 'Electronics', mrp: 449.00, currentPrice: 399.00, imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=200', retailer: 'Sonos', priceHistory: generatePriceHistory(430, 20, 'stable') },
  { id: '28', name: 'Allbirds Tree Runners', category: 'Footwear', mrp: 98.00, currentPrice: 78.00, imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=200', retailer: 'Allbirds', priceHistory: generatePriceHistory(90, 7, 'down') },
  { id: '29', name: 'Theragun Mini 2.0', category: 'Health', mrp: 199.00, currentPrice: 149.00, imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200', retailer: 'Therabody', priceHistory: generatePriceHistory(180, 15, 'down') },
  { id: '30', name: 'Vitamix A3500 Blender', category: 'Home', mrp: 649.95, currentPrice: 549.95, imageUrl: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=200', retailer: 'Vitamix', priceHistory: generatePriceHistory(600, 30, 'stable') },
  { id: '31', name: 'GoPro Hero 12 Black', category: 'Electronics', mrp: 399.99, currentPrice: 349.99, imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200', retailer: 'GoPro', priceHistory: generatePriceHistory(380, 18, 'down') },
  { id: '32', name: 'North Face Puffer Jacket', category: 'Clothing', mrp: 299.00, currentPrice: 229.00, imageUrl: 'https://images.unsplash.com/photo-1544923246-77307dd270b4?w=200', retailer: 'North Face', priceHistory: generatePriceHistory(270, 20, 'down') },
  { id: '33', name: 'Xbox Series X', category: 'Gaming', mrp: 499.99, currentPrice: 449.99, imageUrl: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=200', retailer: 'Microsoft', priceHistory: generatePriceHistory(480, 15, 'down') },
  { id: '34', name: 'Philips Hue Starter Kit', category: 'Home', mrp: 199.99, currentPrice: 159.99, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200', retailer: 'Philips', priceHistory: generatePriceHistory(185, 12, 'down') },
  { id: '35', name: 'Breville Barista Express', category: 'Home', mrp: 749.95, currentPrice: 629.95, imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200', retailer: 'Breville', priceHistory: generatePriceHistory(700, 35, 'stable') },
  { id: '36', name: 'Apple Watch Ultra 2', category: 'Electronics', mrp: 799.00, currentPrice: 749.00, imageUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=200', retailer: 'Apple Store', priceHistory: generatePriceHistory(780, 20, 'stable') },
  { id: '37', name: 'Anker PowerCore 26800', category: 'Electronics', mrp: 65.99, currentPrice: 52.99, imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=200', retailer: 'Amazon', priceHistory: generatePriceHistory(60, 5, 'down') },
  { id: '38', name: 'Osprey Atmos 65 Backpack', category: 'Outdoor', mrp: 290.00, currentPrice: 249.00, imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200', retailer: 'REI', priceHistory: generatePriceHistory(275, 15, 'stable') },
  { id: '39', name: 'Fake Deal: Mystery Headphones', category: 'Electronics', mrp: 599.99, currentPrice: 299.99, imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200', retailer: 'ShadyDeals', priceHistory: generatePriceHistory(280, 10, 'spike') },
  { id: '40', name: 'Fake Deal: "Premium" Sneakers', category: 'Footwear', mrp: 350.00, currentPrice: 175.00, imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200', retailer: 'QuickSale', priceHistory: generatePriceHistory(160, 8, 'spike') },
];

export function getProductFromUrl(url: string): Product {
  const hash = url.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = hash % products.length;
  return products[index];
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}
