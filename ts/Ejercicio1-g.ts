interface Vehicle {
    model: string;
    year: number;
    color: string;
    wheels: number;
    start(): string; 
}

interface Car extends Vehicle {
    doors: number;
}

interface Motorcycle extends Vehicle {
    helmetStorage: boolean;
}


class CarModel implements Car {
    
    model: string;
    year: number;
    color: string;
    wheels: number = 4; 
    doors: number;

    constructor(model: string, year: number, color: string, doors: number) {
        this.model = model;
        this.year = year;
        this.color = color;
        this.doors = doors;
    }

    start(): string {
        return `¡El coche ${this.model} (${this.color}) ha arrancado!`;
    }
}

const miCoche: Car = new CarModel("Audi Q5", 2025, "Gris Oscuro", 5);

console.log("--- RESULTADOS EJERCICIO 1 ---");
console.log(`Modelo: ${miCoche.model}`);
console.log(`Año: ${miCoche.year}`);
console.log(`Color: ${miCoche.color}`);
console.log(`Ruedas: ${miCoche.wheels}`);
console.log(`Puertas: ${miCoche.doors}`);
console.log(miCoche.start());
console.log("---------------------------");