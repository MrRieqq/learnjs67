// Методы примитивов
let roma = {
    name: "Рома",
    sayHi: function() {
        console.log("Привет, дружище!");
    }
}
roma.sayHi();

let str = "Привет"
console.log(str.toUpperCase())

let num = 1.2345678;
console.log(num.toFixed(2))


// Числа
let billion = 1000000000;
console.log(billion)
// _ - "синтаксический сахар"
let billion1 = 1_000_000_000;
console.log(billion1)

// e - нулей после числа
let billion2 = 1e9;
console.log(billion2)
console.log(7.3e9)

// 1.23e6 === 1.23 * 1000000
let mcs = 0.000001;
console.log(mcs);
let mcs2 = 1e-6;
console.log(mcs2);
// 1.23 делится на 1 с 6 нулями
// 1.23e-6 === 1.23 / 100000 (=0.00000123)

// 16-ые, 2-ые и 8-ые числа
console.log(0xff);
console.log(0xFF); // тоже самое, т.к регистр не имеет значение

let a = 0b11111111; // двоичная (бинарная) форма записи числа 255
let b = 0o377; // восьмеричная форма записи числа 255
console.log(a=b); // true, т.к с двух сторон число равняется 255

// Метод toString(base) возвращает строковое представление числа num в системе счисления base
console.log(123456..toString(36)); //2n9c

let num3 = 255;
console.log(num3.toString(16)); // ff
console.log(num3.toString(8)); // 377
console.log(num3.toString(2)); // 11111111

// Округление
// Math.floor - округление в меньшую сторону: 3.1 становится 3, а -1.1 = -2
// Math.floor - округление в большую сторону: 3.1 становится 4, а -1.1 = -1
// Math.floor - округление до ближайшего целого: 3.1 становится 3, 3.6 становится 4, а -1.1 = -1
// Math.floor - производит удаление дробной части без округления 3.1 = 3, а -1.1 = -1

let num4 = 1.23456;
console.log(Math.round(num4* 100) / 100); // 1.23456 -> 123.456 -> 123 -> 1.23

// Метод toFixed(n) окгруляет число до n знаков после запятой и возвращает строковое представление результата
let num5 = 12.34;
console.log(num5.toFixed(1)); // 12.3

let num6 = 12.34;
console.log(num6.toFixed(5)); // 12.34000, добавлены нули, чтобы получить 5 знаков

let sum = 0.1 + 0.2;
console.log(sum.toFixed(2)); // 0.30 -- строка

let sum2 = 0.1 + 0.2;
console.log(+sum2.toFixed(2)); // 0.3 -- число

// isFinite(value) - преобразует аргумент в число и возвращает true,
// если оно является обычным числом, т.е. не NaN/Infinity/-Infinity

// Методы Number.isNaN и Number.isFinite - наиболее строгие версии функций isNaN и isFinite
// Number. isNaN(value) возвращает true, только в том случае, если аргумент принадлежит к типу
// number и является NaN. Во всех остальных случаях возвращает false
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN("str" / 2)); // true
console.log(Number.isNaN("str")); // false - т.к. "str" является строкой, а не числом
console.log(isNaN("str")); // true - т.к isNaN сначала преобразует строку "str" в число
// и уже в результате преобразования получает NaN

// Number.isFinite(value)
console.log(Number.isFinite(123)); // true
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isFinite(2/0)); // false

console.log(Number.isFinite("123")); // false, т.к "123" является строкой, а не числом
console.log(isFinite("123")); // true, т.к isFinite сначала преобразует строку 123 в число 123

// parseInt и parseFloat
// parseInt - возвращает целое число, а parseFloat - возвращает число с плавающей точкой (дробное)
console.log(parseInt('100px')); // 100
console.log(parseFloat('12.5em')); // 12.5
console.log(parseInt('12.3')); // 12, возвращается только целая часть
console.log(parseFloat('12.3.4')); // 12.3, произойдёт остановка чтения на второй точке

// Math.random() - возвращает псевдослучайное число в диапазоне от 0 (включительно) до 1 (но не включая 1)
console.log(Math.random())
console.log(Math.random())
console.log(Math.random())
// Math.max(a,b,c, ...) / Math.min(a,b,c, ...)
// Возвращает наибольшее/наименьшее число из перечисленных аргументов
console.log(Math.max(3,5,-10,0,1))
console.log(Math.min(1,2))
// Math.pow(n, power)
// Возвращает число n возведенное в степень power
console.log(Math.pow(2,10))

// Строки
function sum3(a,b){
    return a + b;
}
console.log(`1+2=${sum3(1,2)}`); // 1+2=3

let guestlist = `Гости:
Джон
Питер
Мэри
`
console.log(guestlist);

let guestlist2 = "Гости: \n Джон\n Питер\n Мэри"
console.log(guestlist2);

// length - длина строки
console.log(`My\n`.length);

// Доступ к символам
let str1 = `Hello`;
// получаем первый символ
console.log(str1[0]) // H
console.log(str1.at(0)) // H
// получаем последний символ
console.log(str1[str1.length-1]) // O
console.log(str1.at[-1]) // O

for(let char of "Hello"){
    console.log(char); // H,e,l,l,o
}

// Изменение регистра
// toLowerCase() и toUpperCase
console.log('Interface'.toUpperCase());
console.log('Interface'.toLowerCase());
// смена регистра для конкретного символа
console.log('Interface'[0].toLowerCase());

// Поиск подстроки
// indexOf(substr, pos) - он ищет подстроку substr в строке str, начиная с позиции pos, и возвращает позицию на которой
// располагается совпадение либо -1 при их отсутствии
let str3 = "Widget with id";
console.log(str3.indexOf("Widget")); // 0 - потому что подстрока Widget найдена в начале
console.log(str3.indexOf("widget")); // -1, совпадений нет, поиск чувствителен к регистру
console.log(str3.indexOf("id")); // 1, подстрока id найдена на позиции 1

let str4 = "Ослик Иа-Иа посмотрел на виадук";
let target = "Иа"; // Цель поиска

let pos = 0;
while (true) {
    let foundPos = str4.indexOf(target, pos);
    if (foundPos === -1 )
        break;

    console.log(`Найдено тут: ${foundPos}`);
    pos = foundPos + 1;
}

let str5 = "Widget";
if (~str5.indexOf("Widget")) {
    console.log('Совпадение есть');
}

// includes, startsWith, endsWith
console.log("Widget with id".includes("Widget")); // true
console.log("Widget with id".includes("weeieie")); // false

console.log("Widget".startsWith("Wid")); // true, "Wid" - начало "Widget"
console.log("Widget".endsWith("get")); // true, "get" - окончание "Widget"

// Получение подстроки - substring, substr, slice
// str.slice(start[, end]) - возвращает часть строки от start, до (но не включая) end
let str6 = "stringify";
// 'strin', символы от 0 до 5 (не включая 5)
console.log(str6.slice(0,5));
// 's', от 0 до 1, не включая 1, т.е. только один символ на позиции 0
console.log(str6.slice(0,1));
console.log(str6.slice(2));

// str.substring(stary [, end])
//возвращает часть строки между start и end
console.log(str6.substring(2,6)); // "ring"
console.log(str6.substring(6,2)); // "ring"

// str.substr(start [, length]) - Возвращает часть строки от start длины length
console.log(str6.substr(2,4)); // ring - получаем 4 символа, начиная с 2

// Сравнивание строк
// codePointAt(pos) - возвращает код для символа, находящегося на позиции pos
console.log("z".codePointAt(0)); // 122
console.log("Z".codePointAt(0)); // 90

console.log("p".codePointAt(0)); // 112
console.log("P".codePointAt(0)); // 80

console.log("l".codePointAt(0)); // 108
console.log("L".codePointAt(0)); // 76

console.log("q".codePointAt(0)); // 113
console.log("Q".codePointAt(0)); // 81

console.log("g".codePointAt(0)); // 103
console.log("G".codePointAt(0)); // 71

// string.fromCodePoint(code) - создаёт символ по его коду (code)
console.log(String.fromCodePoint(902))

let str7 = '';
for (let i = 65; i<=220;i++) {
    str7 += String.fromCodePoint(i);
}
console.log(str7);

//str.localeCompare(str2) - возвращает число, которое показывает, какая строка больше в соответствии с правилами языка
console.log('Osterreich'.localeCompare('Zealand')); // 1

// Массивы
let fruits = ["Яблоко", "Апельсин", "Слива"]
console.log(fruits.length); // 3
console.log(fruits);

//разные элементы значений
let arr = [
    'Яблоко',
    {name: 'Джон'},
    true,
    function (){console.log("Привет");}
];

console.log(arr[1].name) // получить элемент с индексом 1
arr[3](); // получить элемент с индексом 3
// at
let fruits1 = ["Apple","Orange","Plum"]
console.log(fruits1.at(-1)); // Plum

// pop - удаляет последний элемент из массива и удаляет его
console.log(fruits.pop());
console.log(fruits);
// push - Дбавляет элемент в конец массива
fruits.push("Груша");
console.log(fruits)
// shift - удаляет из массива первый элемент и возвращает его
console.log(fruits.shift());
console.log(fruits);
// unshift - добавляет элемент в начало массива
fruits.unshift('Банан');
console.log(fruits);

// методы push и unshift - могут добавлять сразу несколько элементов
let fruits2 = ["Яблоко"]
fruits2.push("Апельсин","Мандарин")
fruits2.push("Ананас","Лимон")

console.log(fruits2)

// Перебор элементов
let arr3=["Яблоко","Апельсин","Мандарин"]
for (let i =0;i<arr.length;i++){
    console.log(arr3[i])
}

for (let arr of arr3){
    console.log(arr);
}
// Многомерные массивы
let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
];
console.log(matrix[1][1]); // 5, центральный элемент

// Методы массивов
// arr.splice(start[, deleteCount, elem1, ..., elemN])
// он изменяет arr начиная с индекса start: удаляет deleteCount элементов и затем вставляет elem1... на их место.
// возвращает массив из удалённых элементов
let arr4 = ["Я","изучаю","Javascript"]
arr4.splice(1,1) // начиная с индекса 1, удалить 1 элемент
console.log(arr4);

let arr5 = ["Я","изучаю","Javascript","прямо","сейчас"]
arr5.splice(0,3, "Давай","танцевать") // начиная с индекса 0, заменить эти элементы другими (удаление)
console.log(arr5);

let arr6 = ["Я","изучаю","Javascript","прямо","сейчас"]
arr6.splice(0,0, "Давай","танцевать") // начиная с индекса 0, заменить эти элементы в массив
console.log(arr6);

// slice
// arr.slice([start],[end])
let arr7 = ["t","e","s","t"]
console.log(arr7.slice(1,3)); // e, s (копирует с 1 до 3)
console.log(arr7.slice(-2)); // s, t (копирует с -2 до конца)

// concat - создает новый массив, в который копирует данные из других массивов и доп. значения
// arr.concat(arg1, arg2...)
let arr8 = [1,2];

// создать массив из: arr  [3,4]
console.log(arr8.concat([3,4])); // 1,2,3,4
// создать массив из: arr  [3,4] и [5,6]
console.log(arr8.concat([3,4],[5,6])); // 1,2,3,4,5,6
// создать массив из: arr и [3,4], потом добавить значения 5 и 6
console.log(arr8.concat([3,4],5,6)); // 1,2,3,4,5,6

// Перебор: forEach
// вывод каждого элемента в целевом массиве
["Первый","Второй","Третий"].forEach(console.log);
// добавляет позицию элемента в целевом массиве
["Первый","Второй","Третий"].forEach((item,index,array) =>{
   console.log(`y ${item} индекс ${index} в ${array}`);
});

// Поиск в массиве
// filter
let users = [
    {id: 1, name: "Вася"},
    {id: 2, name: "Петя"},
    {id: 3, name: "Маша"},
];
// возвращает массив, состоящий из двух первых пользователей
let someUsers = users.filter(item => item.id < 3)
console.log(someUsers.length); // 2

// map
let lengths = ["Длина", "Ширина", "Высота"].map(item => item.length);
console.log(lengths);
// sort - используется для сортировки
function compareNumeric(a, b) {
    if (a > b) return 1;
    if (a == b) return 0;
    if (a < b) return -1;
}
let arr9 = [1, 2, 15];
arr9.sort(compareNumeric);
console.log(arr9); // 1, 2, 15

// reverse - меняет порядок элементов в массиве на обратный
let arr10 = [1, 2, 3, 4, 5];
arr10.reverse();
console.log(arr10); // 5, 4, 3, 2, 1
// split и join
// split - разбивает строку на массив по заданному разделителю
let names = "Вася, Петя, Маша";
let arr11 = names.split(', ');
for (let name of arr11) {
    console.log(`Сообщение получат: ${name}.`);
}
// join - создаёт строку из элементов arr, вставляя glue между ними
let names1 = ["Вася,Петя,Маша"];
let str10 = names1.join(';'); // объединить массив в строку через ;
console.log(str10);












