// 3 ГЛАВА. 1.1 Открытие окон и методы window
// window.open(url, name, params)
let newWindow = open('/', 'example', 'width=300,height=300')
newWindow.focus();

console.log(newWindow.location.href);

newWindow.onload = function() {
    let html = `<div style="font-size:30px">Добро пожаловать!</div>`;
    newWindow.document.body.insertAdjacentHTML('afterbegin', html);
}

// 1.2 Общение между окнами
iframe.onload = function() {
    iframe.contentDocument.body.prepend("Привет, мир!");
};

console.log(iframe1.contentWindow == frames[1]);
console.log(iframe1.contentWindow == frames.win);

// 2.1 ArrayBuffer, бинарные массивы
// бинарный массив из 4х байт, каждый имеет максимальное значение
let buffer = new Uint8Array([255,255,255,255]).buffer;

let dataView = new DataView(buffer);

// получим 8-битное число на позиции 0
console.log(dataView.getUint8(0)); // 255

// получим 16-битное число на позиции 0, оно состоит из 2-х байт, вместе составляющих число 65535
console.log(dataView.getUint16(0)); // 65535

// получим 32-битное число на позиции 0
console.log(dataView.getUint32(0)); // 4294967295

// 2.2 TextDecoder/Encoder
// TextDecoder - декодирует строку
let uint8Array = new Uint8Array([72, 101, 108, 108, 111]);
console.log(new TextDecoder().decode(uint8Array)); // Hello

let uint8Array1 = new Uint8Array([0, 72, 101, 108, 108, 111, 0]);

// Возьмем строку из середины массива
// Так же обратите внимание, что это создает только новое представление без копирования самого массива
// Изменения в содержимом созданного подмассива повлияет на исходный массив и наоборот
let binaryString = uint8Array1.subarray(1, -1);

console.log(new TextDecoder().decode(binaryString));

// TextEncoder - кодирует строку в бинарный массив
let encoder = new TextEncoder();
let uint8Array2 = encoder.encode("Hello");
console.log(uint8Array2); // 72, 101, 108, 108, 111

// 2.3 Blob
// Берем любое изображение
let img = document.querySelector('img');

// создаем <canvas> того же размера
let canvas = document.createElement('canvas');
canvas.width = img.clientWidth;
canvas.height = img.clientHeight;

let context = canvas.getContext('2d');

// копируем изображение в canvas (метод позволяет вырезать часть изображения)
context.drawImage(img, 0, 0);
// мы можем вращать изображение при помощи context.rotate() и делать множество других преобразований

// toBlob является асинхронной операцией, для которой callback-функция вызывается при завершении
canvas.toBlob(function(blob) {
    // после того, как Blob создан, мы его загружаем
    let link = document.createElement('a');
    link.download = 'example.png';

    link.href = URL.createObjectURL(blob);
    link.click();

    // удаляем внутренню ссылку на Blob, что позволит браузеру очистить память
    URL.revokeObjectURL(link.href);
}, 'image/png');

// 2.4 File и FileReader
function showFile(input) {
    let file = input.files[0]

    console.log(`File name: ${file.name}`); // имя файла
    console.log(`Last modified: ${file.lastModified}`); // таймстамп для даты последнего изменения
}
// FileReader
function readFile(input) {
    let file = input.files[0];

    let reader = new FileReader();

    reader.readAsText(file);

    reader.onload = function() {
        console.log(reader.result);
    };

    reader.onerror = function() {
        console.log(reader.error);
    };
}
// 3.1 FETCH
let url = 'https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits';
let response = await fetch(url);

let commits = await response.json(); // читаем ответ в формате JSON
console.log(commits[0].author.avatar_url)

// Тоже самое только без await, с использованием промисов
fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits')
    .then(response => response.json())
    .then(commits => console.log(commits[0].author.login));

// Получение ответа в виде текста, а не в формате JSON
let response1 = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits');
let text = await response1.text(); // прочитать тело ответа как текст
console.log(text.slice(0, 255) + '...');


