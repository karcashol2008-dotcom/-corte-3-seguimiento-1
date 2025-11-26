interface User {
    id: number;
    name: string;
    email: string;
}

interface Admin extends User {
    role: "admin";
    permissions: string[];
}

function printUserData(person: User | Admin): void {
    console.log(`ID: ${person.id}`);
    console.log(`Name: ${person.name}`);
    console.log(`Email: ${person.email}`);
    
    if ('role' in person) {
        console.log(`Role: ${person.role}`);
        console.log(`Permissions: ${person.permissions.join(', ')}`);
    } else {
        console.log("Type: Standard User");
    }
    console.log('---');
}


const standardUser: User = {
    id: 101,
    name: "Elena Giraldo",
    email: "elena.g@example.com"
};

const superAdmin: Admin = {
    id: 202,
    name: "Camilo Velez",
    email: "camilo.v@admin.com",
    role: "admin",
    permissions: ["READ", "WRITE", "DELETE"]
};

console.log("--- INICIO DE PRUEBAS ---");
console.log("Imprimiendo Usuario Estándar:");
printUserData(standardUser);

console.log("Imprimiendo Usuario Administrador:");
printUserData(superAdmin);
console.log("--- FIN DE PRUEBAS ---");