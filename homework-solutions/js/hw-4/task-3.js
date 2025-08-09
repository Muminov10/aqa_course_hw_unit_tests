/*

(НЕ ОБЯЗАТЕЛЬНО)

Преобразовать Task 2 таким образом, чтобы значение НАПРИМЕР '2' (т.е. ЛЮБАЯ строка в которой лежат ТОЛЬКО ЦИФРЫ) пропускалось, 
  преобразовываясь в number

*/
let minAge = 18;
let maxAge = 60;

// Пример: пробуй разные варианты: "2", "19", 19, "abc", "12abc"
let age = "19";

// Если age — строка с цифрами, преобразуем её в число
if (typeof age === "string" && /^\d+$/.test(age)) {
  age = Number(age);
}

// Если после этого age не число → ошибка
if (typeof age !== "number" || isNaN(age)) {
  console.log("Incorrect data type");
} else {
  if (age < minAge) {
    console.log(`You don't have access cause your age is ${age}. It's less than ${minAge}.`);
  } else if (age >= minAge && age < maxAge) {
    console.log("Welcome!");
  } else if (age > maxAge) {
    console.log("Keep calm and look Culture channel");
  } else {
    console.log("Technical work");
  }
}
