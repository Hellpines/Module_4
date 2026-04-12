const age: number = 19;
const userName: string = "Ilya";
const isStudent: boolean = true;

const product: { id: number; name: string } = { 
    id: 1, 
    name: "milk" 
};

const prices: number[] = [100, 200, 748];

const userRole: [number, string] = [1, "Admin"];

let unknownTest: unknown = 2026;

function logInfo(): void { 
    console.log("smthing"); 
}

function fail(): never { 
    throw new Error("error"); 
}

let nullExample: null = null;
let undefinedExample: undefined = undefined;

enum Direction { 
    Up, 
    Down, 
    Left, 
    Right 
}

let moveDirection: Direction = Direction.Up;

type ID = string | number;

interface Point { 
    x: number; 
    y: number;
}

interface ColorPoint extends Point { 
    color: string; 
}

let myId: ID = 101;

function processData(value: string | number | string[]) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }

    if (Array.isArray(value)) {
        return value[0];
    }

    return value.toFixed(2);
}

interface Square { 
    kind: "square"; 
    size: number; 
}

interface Circle { 
    kind: "circle"; 
    radius: number;
}

function getArea(shape: Square | Circle) {
    if (shape.kind === "square") {
        return shape.size ** 2;
    }

    return Math.PI * shape.radius ** 2;
}

function multiply(a: number, b: number): number {
    return a * b;
}

class Animal {
    name: string;

    constructor(name: string) { 
        this.name = name; 
    }

    makeSound(): void { 
        console.log("Rrrr"); 
    }
}


function identity<T>(arg: T): T { 
    return arg; 
}

const output = identity<string>("str");

class Box<T> {
    content: T;

    constructor(value: T) { 
        this.content = value; 
    }
}

const numberBox = new Box<number>(100);

let someRawValue: unknown = "Hello TS";
let strLength: number = (someRawValue as string).length;

interface Todo { 
    title: string; 
    description: string 
}

const partialTodo: Partial<Todo> = { 
    title: "Buy milk" 
};

const requiredTodo: Required<Todo> = { 
    title: "Work", 
    description: "Hard" 
};

const readonlyTodo: Readonly<Todo> = { 
    title: "Done", 
    description: "No edits" 
};