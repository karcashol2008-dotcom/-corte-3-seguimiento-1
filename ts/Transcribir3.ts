// funcion flecha, parametro numerico tipo retorno
interface IEmployee{
    empCode: number;
    empName: string;
    getSalary: (n:number) => number;
    getManagerNamee(y:number): string;
}

//interfaz IEmployeedefine tipo variable
interface KeyPair{
    kay: number;
    value: string;
}
let kv1: KeyPair = { kay:1, value:"steve"};
let kv2: KeyPair = { kay:1, val:"Steve"};
let kv3: KeyPair = { key:1, value:100};

//definir tipo de funcion
interface KeyValueProcessor{
    (key: number, value: string):void;
};

function addKeyValue(key:number, value:string):void{
    console.log('addKeyValue: key =' + key + ', value =' + value)
}

let kpv: KeyValueProcessor = addKeyValue;
kvp(1,'Bill');

kvp = updateKeyValue;
kpv(2,'Steve');

//interface define tipo de matriz donde puede definir indice y valores
interface NumList{
    [index:number]:number
}
let numArr: NumList = [1, 2, 3];
numArr[0];
numArr[1];

interface IStringList{
    [index:string]:string
}
let strArr : IStringList = {};
strArr["TS"] = "Typescript";
strArr["JS"] = "Javascript";

//declarar interface con propiedades excesivas
interface IEmployee{
    empCode: number;
    empName: string;
    empDept?: string;
}
let empObj1: IEmployee = {
    empCode:1
    empName:"Steve"
}
let empObj2: IEmployee = {
    empCode:1
    empName:"Bill"
    empDept:"IT"
}

//marcar propiedad como solo lectura
interface Citizen{
    name: string;
    readonly SSN: number;
}
let personObj: Citizen = {SSN: 110555444, name: 'James Bond'}
personObj.name = 'Steve Smith';
personObj.SSN = '333666888';

//interface amplia una o mas interfaces
interface IPerson{
    name: string;
    gender: string;
}
interface IEmployee extends IPerson{
    empCode: number;
}
let empObj:IEmployee = {
    empCode:1,
    name:"Bill",
    gender:"Male"
}

//implementar interfaces
interface IEmployee{
    empCode: number;
    name: string;
    getSalary:(empCode:number) =>number;
}
class Employee implements IEmployee{
    empCode: number;
    name: string;

    constructor(code:number, name: string){
        return 20000;
    }
}
let emp = new Employee(1, "Steve");