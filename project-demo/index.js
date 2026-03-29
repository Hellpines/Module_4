"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const age = 19;
const userName = "Ilya";
const isStudent = true;
const product = { id: 1, name: "milk" };
const prices = [100, 200, 748];
const userRole = [1, "Admin"];
let anyTest = "test";
let unknownTest = 2026;
function logInfo() {
    console.log("smthing");
}
function fail() {
    throw new Error("error");
}
let nullExample = null;
let undefinedExample = undefined;
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
let moveDirection = Direction.Up;
let myId = 101;
function processData(value) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    if (Array.isArray(value)) {
        return value[0];
    }
    return value.toFixed(2);
}
function getArea(shape) {
    if (shape.kind === "square") {
        return shape.size ** 2;
    }
    return Math.PI * shape.radius ** 2;
}
function multiply(a, b) {
    return a * b;
}
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log("Rrrr");
    }
}
function identity(arg) {
    return arg;
}
const output = identity("str");
class Box {
    content;
    constructor(value) {
        this.content = value;
    }
}
const numberBox = new Box(100);
let someRawValue = "Hello TS";
let strLength = someRawValue.length;
const partialTodo = {
    title: "Buy milk"
};
const requiredTodo = {
    title: "Work", description: "Hard"
};
const readonlyTodo = {
    title: "Done", description: "No edits"
};
//# sourceMappingURL=index.js.map