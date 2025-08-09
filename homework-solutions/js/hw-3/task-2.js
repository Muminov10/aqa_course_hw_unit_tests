let n = 5;  // Принимаем любое число от 1 до 9

// Создаем строковые версии nn и nnn
let nn = n.toString() + n.toString();       // "55"
let nnn = n.toString() + n.toString() + n.toString(); // "555"

// Складываем как числа
let sum = Number(n) + Number(nn) + Number(nnn);


console.log(sum); // 615, если n = 5