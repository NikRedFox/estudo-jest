export function Sum(x, y){
    return x + y;
}

export function Subtract(x, y){
    return x - y;
}

export function isEven(x){
    return x % 2 === 0;
}

export function Divide(x, y){
    if(y === 0){
        throw new Error("Não é possível dividir por zero");
    }
    return x / y;
}