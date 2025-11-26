interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}

interface Inventory {
    products: Product[];
    
    addProduct(product: Product): void;
    findProduct(searchName: string): Product | undefined;
    getTotalStock(): number;
}

class StoreInventory implements Inventory {

    public products: Product[] = []; 

    addProduct(product: Product): void {
        this.products.push(product);
        console.log(`[LOG] Producto agregado: ${product.name}`);
    }

    findProduct(searchName: string): Product | undefined {
        return this.products.find(p => p.name.toLowerCase() === searchName.toLowerCase());
    }

    getTotalStock(): number {
        return this.products.reduce((total, product) => total + product.stock, 0);
    }
}


console.log("--- RESULTADOS EJERCICIO 3: INVENTORY ---");

const myInventory = new StoreInventory();

const p1: Product = { id: 10, name: "Monitor 4K", price: 550.00, stock: 15 };
const p2: Product = { id: 11, name: "Webcam HD", price: 45.00, stock: 30 };

myInventory.addProduct(p1);
myInventory.addProduct(p2);

const productFound = myInventory.findProduct("monitor 4k");

if (productFound) {
    console.log(`\nBúsqueda exitosa: ${productFound.name} con ${productFound.stock} unidades en stock.`);
} else {
    console.log("\nProducto no encontrado.");
}

console.log(`Inventario Total de Unidades: ${myInventory.getTotalStock()}`); // 15 + 30 = 45
console.log("-----------------------------------------");