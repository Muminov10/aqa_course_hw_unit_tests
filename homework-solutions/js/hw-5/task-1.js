/**
 * Сложить строку с четными числами от 10 до 0, разделенными `-` в переменную evenNumbersResult.
 * Переменная для результата `evenNumbersResult` уже создана и содержит пустую строку.
 * Ожидаемый результат: '10-8-6-4-2-0'
 */

let evenNumbersResult = '';
let nums = [];
for (let i = 10; i >= 0; i-=2 ){
    nums.push(i)
}
evenNumbersResult = nums.join('-');
/**
 * Создать строку из 5 строк с увеличивающимся количеством смайликов ":)".
 * Переменная для результата `smilePatternResult` уже создана и содержит пустую строку.
 * Ожидаемый результат:
 * :)
 * :):)
 * :):):)
 * :):):):)
 * :):):):):)
 */

let smilePatternResult = '';
let line = '';

for (let i = 1; i <= 5; i++){
    line += ':)';
    smilePatternResult += line;
    if (i < 5) {
        smilePatternResult += '\n';
    }
}


/**
 * Заменить все пробелы в переменной text на "1".
 * Переменная для результата `replaceSpacesWithOneResult` уже создана и содержит пустую строку.
 * Ожидаемый результат: 'Hello!1I1am1a1JS1student!'
 */
const text = 'Hello! I am a JS student!';
let replaceSpacesWithOneResult = text.replace ( / /g, '1');

console.log(evenNumbersResult);
console.log(smilePatternResult);
console.log(replaceSpacesWithOneResult);
