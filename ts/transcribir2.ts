// funciones
function display() {
    console.log("Hello Typescript!")
}
display();

console.log(display)

// funciones con parametros
function Sum(x: number, y: number): number{
    return x+y;
}
Sum(2,3);

//funcion anonima
let greeting = function(){
    console.log("Hello Typescript!");
};
greeting();

// anonima parametros y retorno
let Summ = function(x: number, y: number) : number{
        return x + y;
}
Summ(2,3);

//Argumentos compilador
function Greet(greetinng: string, name: string) : string{
    return greetinng + '' + name + '!';
}
Greet("Hello","Students");
Greet("Hi");
Greet("Hi","Bill","Gates");

//agregar valores a los parametros
function Greeet(name: string, greetingg: string = "Hello") : string {
    return greetingg + '' + name + '!';
}
Greeet('Ana');
Greeet('Ana', 'Hi');
Greeet('Juan Jose');

//suma funion flecha
let sum = (x: number, y: number): number => {
    return x + y;
}
sum(10, 20);
// --- flecha sin parametros
let Print = () => console.log("Hello Typescript");
Print();

//          sobrecarga de funciones
function add(a:string, b:string):string;
function add(a:number, b:number):number;
function add(a:any, b:any): any{
    return a + b;
}
console.log(add("hello","steve"))
console.log(add(10,20));

//No se admite sobrecarga con diferentes parametro
function display(a:string, b:string):void
{
    console.log(a + b);
}

function display(a:number):void{
    console.log(a);
}

//cuando no se sabe el numero de parametros , utilizamos parametros de descanso
function Greett(gretting:string, ...names:string[]){
    return gretting + " " + names.join(",") + "!";
}
Greet("Hello", "Steve", "Bill");
Greet("Hello");