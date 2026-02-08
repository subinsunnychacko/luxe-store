// Types
export interface Product {
	id: string;
	name: string;
	description: string;
	price: number;
	stock: number;
	category: string;
	images: string[];
	createdAt: string;
}

export interface CartItem {
	productId: string;
	quantity: number;
}

export interface Order {
	id: string;
	items: (CartItem & { product: Product })[];
	total: number;
	customer: {
		fullName: string;
		email: string;
		phone: string;
		address: string;
		city: string;
		state: string;
		zip: string;
	};
	status: string;
	createdAt: string;
}

// Default seed products
const DEFAULT_PRODUCTS: Product[] = [
	{
		id: "prod_001",
		name: "Aeron Ergonomic Chair",
		description:
			"Experience unparalleled comfort with the Aeron Ergonomic Chair. Crafted with breathable mesh fabric and advanced lumbar support, this chair adapts to your body's natural posture. Features include adjustable armrests, seat depth control, and a smooth tilt mechanism. Perfect for long work sessions, the Aeron delivers premium seating that keeps you focused and comfortable throughout the day.",
		price: 1299.99,
		stock: 15,
		category: "Furniture",
		images: [
			"https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80",
			"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_002",
		name: "MacBook Pro 16-inch M4",
		description:
			"The MacBook Pro 16-inch with M4 chip redefines professional computing. Featuring a stunning Liquid Retina XDR display with ProMotion technology, up to 128GB unified memory, and the most powerful Apple silicon ever. The six-speaker sound system with spatial audio and the advanced camera system make it perfect for creators, developers, and professionals who demand the absolute best.",
		price: 2499.99,
		stock: 25,
		category: "Electronics",
		images: [
			"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
			"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_003",
		name: "Sony WH-1000XM5 Headphones",
		description:
			"Immerse yourself in pure audio bliss with the Sony WH-1000XM5. Industry-leading noise cancellation powered by two processors and eight microphones delivers an unmatched listening experience. With 30 hours of battery life, multipoint connection, and speak-to-chat technology, these headphones seamlessly adapt to your day. The lightweight design with soft-fit leather ensures all-day comfort.",
		price: 349.99,
		stock: 40,
		category: "Electronics",
		images: [
			"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
			"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_004",
		name: "Handcrafted Leather Messenger Bag",
		description:
			"This handcrafted leather messenger bag combines timeless elegance with modern functionality. Made from full-grain Italian leather that develops a beautiful patina over time. Features include a padded 15-inch laptop compartment, multiple organizer pockets, and antique brass hardware. The adjustable strap ensures a comfortable carry whether you're commuting or traveling.",
		price: 289.99,
		stock: 20,
		category: "Accessories",
		images: [
			"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
			"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_005",
		name: "Minimalist Desk Lamp",
		description:
			"Illuminate your workspace with this stunning minimalist desk lamp. The sleek aluminum body houses energy-efficient LED technology with adjustable color temperature from warm 2700K to cool 6500K. Touch-sensitive dimming controls and a flexible gooseneck arm let you direct light exactly where you need it. The weighted base provides stability on any surface.",
		price: 129.99,
		stock: 35,
		category: "Home & Living",
		images: [
			"https://images.unsplash.com/photo-1621177555452-bedbe4c28879?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			"https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_006",
		name: "Premium Running Shoes",
		description:
			"Engineered for peak performance, these premium running shoes feature responsive ZoomX foam cushioning and a breathable Flyknit upper. The carbon fiber plate delivers explosive energy return with every stride. A durable rubber outsole with strategic traction pods ensures grip on any surface. Whether you're training or racing, these shoes are built to help you achieve your personal best.",
		price: 189.99,
		stock: 50,
		category: "Fashion",
		images: [
			"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
			"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_007",
		name: "Ceramic Pour-Over Coffee Set",
		description:
			"Elevate your coffee ritual with this artisan ceramic pour-over set. Hand-thrown by skilled potters, each piece features a unique reactive glaze finish. The set includes a precision dripper with optimized flow ridges, a double-walled carafe that maintains temperature, and two matching cups. The set comes in a beautiful gift box, making it perfect for the coffee connoisseur.",
		price: 79.99,
		stock: 30,
		category: "Home & Living",
		images: [
			"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
			"https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
	{
		id: "prod_008",
		name: "Mechanical Keyboard - Cherry MX",
		description:
			"Type with precision and style on this premium mechanical keyboard. Featuring Cherry MX Brown switches for a satisfying tactile response without excessive noise. The CNC-machined aluminum frame provides solid durability, while per-key RGB backlighting with 16.8 million colors lets you customize your setup. Hot-swappable switches, PBT keycaps, and USB-C connectivity complete the package.",
		price: 169.99,
		stock: 22,
		category: "Electronics",
		images: [
			"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80",
			"https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
		],
		createdAt: new Date().toISOString(),
	},
];

const CATEGORIES = [
	"Electronics",
	"Furniture",
	"Fashion",
	"Accessories",
	"Home & Living",
	"Sports",
	"Books",
	"Beauty",
];

// Storage helpers
const isBrowser = typeof window !== "undefined";

function getItem<T>(key: string, fallback: T): T {
	if (!isBrowser) return fallback;
	try {
		const item = localStorage.getItem(key);
		return item ? JSON.parse(item) : fallback;
	} catch {
		return fallback;
	}
}

function setItem<T>(key: string, value: T): void {
	if (!isBrowser) return;
	localStorage.setItem(key, JSON.stringify(value));
}

// Products
export function getProducts(): Product[] {
	const products = getItem<Product[]>("luxe_products", []);
	if (products.length === 0) {
		setItem("luxe_products", DEFAULT_PRODUCTS);
		return DEFAULT_PRODUCTS;
	}
	return products;
}

export function getProduct(id: string): Product | undefined {
	return getProducts().find((p) => p.id === id);
}

export function addProduct(
	product: Omit<Product, "id" | "createdAt">,
): Product {
	const products = getProducts();
	const newProduct: Product = {
		...product,
		id: `prod_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
		createdAt: new Date().toISOString(),
	};
	products.push(newProduct);
	setItem("luxe_products", products);
	return newProduct;
}

export function updateProduct(
	id: string,
	updates: Partial<Product>,
): Product | null {
	const products = getProducts();
	const index = products.findIndex((p) => p.id === id);
	if (index === -1) return null;
	products[index] = { ...products[index], ...updates };
	setItem("luxe_products", products);
	return products[index];
}

export function deleteProduct(id: string): boolean {
	const products = getProducts();
	const filtered = products.filter((p) => p.id !== id);
	if (filtered.length === products.length) return false;
	setItem("luxe_products", filtered);
	return true;
}

// Cart
export function getCart(): CartItem[] {
	return getItem<CartItem[]>("luxe_cart", []);
}

export function addToCart(productId: string, quantity: number = 1): CartItem[] {
	const cart = getCart();
	const existing = cart.find((item) => item.productId === productId);
	if (existing) {
		existing.quantity += quantity;
	} else {
		cart.push({ productId, quantity });
	}
	setItem("luxe_cart", cart);
	return cart;
}

export function updateCartQuantity(
	productId: string,
	quantity: number,
): CartItem[] {
	const cart = getCart();
	if (quantity <= 0) {
		return removeFromCart(productId);
	}
	const item = cart.find((i) => i.productId === productId);
	if (item) {
		item.quantity = quantity;
	}
	setItem("luxe_cart", cart);
	return cart;
}

export function removeFromCart(productId: string): CartItem[] {
	const cart = getCart().filter((item) => item.productId !== productId);
	setItem("luxe_cart", cart);
	return cart;
}

export function clearCart(): void {
	setItem("luxe_cart", []);
}

// Orders
export function getOrders(): Order[] {
	return getItem<Order[]>("luxe_orders", []);
}

export function addOrder(
	order: Omit<Order, "id" | "createdAt" | "status">,
): Order {
	const orders = getOrders();
	const newOrder: Order = {
		...order,
		id: `ORD-${Date.now().toString(36).toUpperCase()}`,
		status: "Confirmed",
		createdAt: new Date().toISOString(),
	};
	orders.unshift(newOrder);
	setItem("luxe_orders", orders);
	return newOrder;
}

// Categories
export function getCategories(): string[] {
	return CATEGORIES;
}

export function getProductsByCategory(category: string): Product[] {
	return getProducts().filter((p) => p.category === category);
}

export function searchProducts(query: string): Product[] {
	const q = query.toLowerCase();
	return getProducts().filter(
		(p) =>
			p.name.toLowerCase().includes(q) ||
			p.description.toLowerCase().includes(q) ||
			p.category.toLowerCase().includes(q),
	);
}
