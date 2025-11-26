interface Database {
    dbType: string;
    connect(connectionString: string): string;
    find(query: string): string;
    update(recordId: number, data: any): string;
    disconnect(): string;
}

class MySQLDatabase implements Database {
    public dbType: string = "MySQL";

    connect(connectionString: string): string {
        return `[${this.dbType}] Conexión exitosa al servidor. Cadena: ${connectionString.substring(0, 15)}...`;
    }

    find(query: string): string {
        return `[${this.dbType}] Ejecutando consulta optimizada: "${query}"`;
    }

    update(recordId: number, data: any): string {
        return `[${this.dbType}] Actualizando registro ${recordId}. Campos: ${Object.keys(data).join(', ')}.`;
    }

    disconnect(): string {
        return `[${this.dbType}] Cerrando conexión con el servidor.`;
    }
}

class SQLiteDatabase implements Database {
    public dbType: string = "SQLite";

    connect(connectionString: string): string {
        return `[${this.dbType}] Abriendo archivo de base de datos local: ${connectionString}`;
    }

    find(query: string): string {
        return `[${this.dbType}] Buscando datos en el archivo (consulta simple): "${query}"`;
    }

    update(recordId: number, data: any): string {
        return `[${this.dbType}] Realizando COMMIT de la transacción para el registro ${recordId}.`;
    }

    disconnect(): string {
        return `[${this.dbType}] Cerrando archivo de la base de datos local.`;
    }
}

console.log("--- RESULTADOS EJERCICIO 5: PROGRAMACIÓN POR INTERFAZ ---");

let sqlDb: Database = new MySQLDatabase();
let localDb: Database = new SQLiteDatabase();

console.log("\n*** OPERACIONES CON MYSQL ***");
console.log(sqlDb.connect("mysql://user:pass@host:3306/db_prod"));
console.log(sqlDb.find("SELECT * FROM products"));
console.log(sqlDb.update(15, { status: "sold" }));
console.log(sqlDb.disconnect());

console.log("\n*** OPERACIONES CON SQLITE ***");
console.log(localDb.connect("/ruta/a/data/app.db"));
console.log(localDb.find("SELECT name FROM config"));
console.log(localDb.update(3, { value: 1 }));
console.log(localDb.disconnect());

console.log("---------------------------------------------------------");