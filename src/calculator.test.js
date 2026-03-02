import {Sum, Subtract, Divide, isEven} from './calculator.js';

test("Deve somar corretamente", () => {
    expect(Sum(2, 3)).toBe(5);
});

test("Deve subtrair corretamente", () => {
    expect(Subtract(5, 3)).toBe(2);
});

test("Deve verificar se um número é par", () => {
    expect(isEven(4)).toBe(true);
    expect(isEven(3)).toBe(false);
});

test("Deve dividir corretamente", () => {
    expect(Divide(10, 2)).toBe(5);
});

test("Deve lançar erro ao dividir por zero", () => {
    expect(() => Divide(10, 0)).toThrow("Não é possível dividir por zero");
});