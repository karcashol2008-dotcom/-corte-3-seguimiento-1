interface BaseObject {
    id: number;
}

interface User extends BaseObject {
    username: string;
    email: string;
}

interface Product extends BaseObject {
    name: string;
    price: number;
}

interface Order extends BaseObject {
    date: Date;
    totalAmount: number;
}

function printData<T extends BaseObject>(item: T): void {
    console.log(`\n--- Imprimiendo Objeto (ID: ${item.id}) ---`);
    
    // Recorremos las propiedades del objeto para imprimirlas dinámicamente
    for (const [key, value] of Object.entries(item)) {
        if (key !== 'id') {
            // Formateo simple de la clave
            const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
            console.log(`- ${formattedKey}: ${value}`);
        }
    }
}


const newUser: User = { 
    id: 1, 
    username: "jsmith", 
    email: "jsmith@example.com" 
};

const newProduct: Product = { 
    id: 101, 
    name: "Smartphone X", 
    price: 699.99 
};

const newOrder: Order = { 
    id: 5001, 
    date: new Date('2025-11-15').toLocaleDateString('es-ES'), // Formateo para la salida
    totalAmount: 1450.50 
};

console.log("--- RESULTADOS EJERCICIO 4: GENÉRICOS ---");
printData(newUser);
printData(newProduct);
printData(newOrder);
console.log("------------------------------------------");