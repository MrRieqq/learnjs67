// hello world
/*
    alert("Привет");
    alert("Мир");

// Переменные
let message;
oldMessage = "Hello";
message = "World!";
console.log(message);

let newMessage = "Hello";
console.log(newMessage);

let user = 'John';
let age = 25;
let userMessage = oldMessage;
console.log(userMessage);

// Имана переменных
let userName = "John";
let test123;
let $=1;
let _=2;

console.log($+_);
/*
let 1a; // неправильно - не может начинаться с цифры

let my-name; // неправильно - дефис не разрешен в имени


// Константы

const myBirthday = '18.04.1982';
myBirthday = '01.01.2001';


// Типы данных

// Не будет ошибкой
let typeMessage = "hello";
typeMessage = 123456

// число
let n = 123;
n = 12.345;

// NaN - вычислительная ошибка, результат неправильной или неопр нат. операции
console.log(NaN + 1);
console.log(3 + NaN);
console.log("не число " / 2-1);

let name = "Иван";
// Вставим переменную
console.log( `Привет, ${name}!` );
// Вставим выражение
console.log( `результат: ${1 + 2}` );

// Логический тип boolean
let isGreater = 4 < 1;
console.log(isGreater);

let age1;
console.log(age1); // - undefined

// Оператор typeof
console.log(typeof undefined);
console.log(typeof 0);
console.log(typeof true);
console.log(typeof "foo");
console.log(typeof Symbol("id"));
console.log(typeof Math);
console.log(typeof alert);

// Взаимодействия
// prompt
/*
let age2 = prompt("Сколько тебе лет?", 100);
console.log(`Тебе ${age2} лет!`);

// confirm
let isBoss = confirm("Ты здесь главный?")
console.log(isBoss);
// Преобразование типов
// строковое преобразование

let value =true;
console.log(typeof (value));

value=String(value);
console.log(typeof (value));

// численное преобразование
console.log("6" / "2"); // 3, Строки преобразуются в числа

let str ="123";
console.log(typeof str);

let num = Number(str)

console.log(typeof num);

// Логическое преобразование
console.log(Boolean(1));
console.log(Boolean(0));

console.log(Boolean("Привет!"));
console.log(Boolean(""));

// Базовые операторы, математика
let x = 1;
x = -1;
console.log(x); // -1, Применили унырный минус

let q = 1, y = 3;
console.log(y-q);

// Взятие остатка
console.log(5%2);
console.log(8%3);
console.log(8%4);

// Возведение в степень
console.log(2**2); //4
console.log(2**3); //8
console.log(2**4); //16

console.log(4**(1/2)); // Степень 1/2 эквивалентна взятию квадратного корня

// Сложение строк

let s = "моя" + " строка";
console.log(s)

// Вычитание и деление
console.log(6-"2"); // 4, "2" приводится к числу
console.log("6"/ "2"); // 3, "2" оба операнда приводятсяк числам

// Бинарный/унарный плюс
let apples ="2";
let oranges ="3";
console.log(apples + oranges);

let apples1 ="2";
let oranges1 ="3";
console.log(+apples1 + +oranges1);

// Присваивание по цепочке
let i,o,p;
i=o=p=2+2;
console.log(i); // 4
console.log(o); // 4
console.log(p); // 4

// Инкремент/Декремент
let counter =2;
counter++;
console.log(counter);

let counter1 =2;
counter1--;
console.log(counter1);

//
console.log('2' > 1); //true, строка '2' становится числом 2
console.log('01' == 1); //true, строка '01' становится числом 1

// Условное ветвление if, "?"
let year = prompt("В каком году кирюха покакал?");
if (year == 2026) console.log("Верно, вы выйграли автомобиль!")

// if...else
let year1 = prompt("В каком году сосал?")
if (year1 < 2015) {
    console.log('Это слишком рано...');
}
else if (year1 > 2015) {
    console.log("Это поздновато");
}
else{
    console.log("Да есть же");
}

// Тернарный оператор "?"
let age3 = prompt("Возраст?", 18);
let message2 = (age < 3) ? "Здравствуй, малыш!":
    (age3 < 18) ? 'Привет!':
    (age3 < 100) ? "Здравствуйте!": "Какой необычный возраст";
console.log(message2)

// Логические операторы
let hour = 9;
let isWeekend = true;

if(hour < 10 || hour > 18 || isWeekend){
    console.log("Офис закрыт");
}

// И &&
// если первый операнд истинный, и возвращает второй:
console.log(1&&0);
console.log(1&&5);
// если первый операнд ложный, и возвращает его, второй операнд игнорируется
console.log(null&&5); // null
console.log(0&& "Какая то строка") // 0

// &&= Логическое присваивание И
let greeting = "Привет"; // строка непустая, поэтому будет преобразована к логич. знач.
greeting &&= greeting + " , пользователь"; // тоже самое что true && (greeting = greeting)
console.log(greeting);

// Операторы нулевого слияния
// ??
let firstName = null;
let lastName = null;
let nickName = "СуперКодер";

// показывает первое значение, которое определено:
console.log(firstName ?? lastName ?? nickName ?? "Аноним");

// ||
let firstName1 = null;
let lastName1 = null;
let nickName1 = "СуперКодер";

// показывает первое истинное значение, которое определено:
console.log(firstName1 || lastName1 || nickName1 || "Аноним");

let height = 0;
console.log(height || 100); // 100
console.log(height ?? 100); // 0

// Приоритет равен 3, выше большинства другиъ операций
let height1 = null;
let width1 = null;
// Важно: использование круглых скобок
let area = (height1 ?? 100)*(width1 ?? 50);
console.log(area); // 5000

let userAge = null;
userAge ??= 18;
console.log(userAge);

let a = 2 + 10;

switch (a) {
    case 3:
        alert( 'Маловато' );
        break;
    case 4:
        alert( 'В точку!' );
        break;
    case 5:
        alert( 'Перебор' );
        break;
    default:
        alert( "Нет таких значений" );
}

let b = 3;

switch (b) {
    case 4:
        alert( 'В точку!' );
        break;
    case 3:
    case 5:
        alert( 'Неправильно' );
        alert( 'Очень неправильно' );
        break;
    default:
        alert( "Нет таких значений" );
}
// Типы
let arg = prompt("Введите число?");
switch (arg) {
    case '0':
    case '1':
        alert( 'Один или ноль' );
        break;

    case '2':
        alert( 'Два' );
        break;

    case 3:
        alert( 'Никогда не выполнится!' );
        break;
    default:
        alert( 'Неизвестное значение' );
}
*/
//==============ЗАДАЧА N1==============\\
// Данные первого студента
let name1 = prompt("Введите имя первого студента:");
let age1 = Number(prompt("Введите возраст первого студента:"));

// Данные второго студента
let name2 = prompt("Введите имя второго студента:");
let age2 = Number(prompt("Введите возраст второго студента:"));

// Проверка: старше ли первый студент
console.log(age1 > age2);

// Возраст второго студента через 5 лет
console.log("Возраст второго студента через 5 лет:", age2 + 5);

//==============ЗАДАЧА N2==============\\
let grade = Number(prompt("Введите оценку от 1 до 5:"));

switch (grade) {
    case 1:
        alert("Плохо");
        break;
    case 2:
        alert("Неудовлетворительно");
        break;
    case 3:
        alert("Удовлетворительно");
        break;
    case 4:
        alert("Хорошо");
        break;
    case 5:
        alert("Отлично");
        break;
    default:
        alert("Ошибка: введите число от 1 до 5");
}

//==============ЗАДАЧА N3==============\\
let month = Number(prompt("Введите номер месяца (1–12):"));

switch (month) {
    case 12:
    case 1:
    case 2:
        alert("Зима");
        break;
    case 3:
    case 4:
    case 5:
        alert("Весна");
        break;
    case 6:
    case 7:
    case 8:
        alert("Лето");
        break;
    case 9:
    case 10:
    case 11:
        alert("Осень");
        break;
    default:
        alert("Ошибка: введите число от 1 до 12");
}

//==============ЗАДАЧА N4==============\\
let amount = Number(prompt("Введите сумму покупки:"));
let hasCard = confirm("Есть ли у вас скидочная карта?");
let discount = 0;

if (amount > 1000 && hasCard) {
    discount = 0.10;
} else if (amount > 500) {
    discount = 0.05;
}

let finalAmount = amount - amount * discount;
alert("Итоговая сумма к оплате: " + finalAmount);
