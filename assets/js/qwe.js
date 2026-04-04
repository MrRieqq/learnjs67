
// DOM - Document Object Model - объектная модель документа, которая представляет
// все содержимое страницы в виде объектов, которые можно менять.
document.body.style.background = "red";
setTimeout(() => document.body.style.background = "", 1000);

// BOM - это дополнительные объекты, предоставляемые браузером
// чтобы работать со всем, кроме документа
console.log(location.href); // показывает текущий URL

if (confirm("Перейти на Wikipedia?")) {
    location.href = "https://wikipedia.org"; // перенаправляет браузер на другой URL
}

for (let i = 0; i < document.body.childNodes.length; i++) {
    // alert(document.body.childNodes[i]);
}

// родителем <body> является <html>
console.log(document.body.parentNode === document.documentElement); // выведет true
// после <head> идет <body>
console.log(document.head.nextSibling); // HTMLBodyElement
// перед <body> находится <head>
console.log(document.body.previousSibling); // HTMLHeadElement

// Цикл вывода элементов
for (let elem of document.body.children) {
    console.log(elem);
}
// выводит содержимое первой строки, второй ячейки
console.log(table.rows[0].cells[1].innerHTML) // "два"


// Поиск: getElement, querySelector
// получить элемент
let elem = document.getElementById('elem');
// сделать фон красным
elem.style.background = 'red';

// querySelectorAll - возвращает все элементы, внутри
// elem, удовлетворяющие данному CSS-селекторы
let elements = document.querySelectorAll('ul > li:last-child');
for (let elem of elements) {
    console.log(elem.innerHTML);
}
// querySelector - возвращает первый элемент, соотв. данному CCS-селектору
// находит только первый элемент и останавливается
// matches - проверяет
for (let elem of document.body.children)
{
    if (elem.matches('a[href$="zip"]')) {
        console.log("Ссылка на архив:" + elem.href);
    }
}
// closest - ищет ближайшего предка
let chapter = document.querySelector('.chapter');
console.log(chapter.closest('.book'));
console.log(chapter.closest('.contents'));
console.log(chapter.closest('h1'));

//Классы DOM-узлов
alert( document.body instanceof HTMLBodyElement ); // true HTMLBodyElement – класс для тега <body>,
alert( document.body instanceof HTMLElement ); // true HTMLElement – предоставляет общие для HTML-элементов методы (и геттеры/сеттеры),
alert( document.body instanceof Element ); // true Element – это базовый класс для DOM-элементов.
alert( document.body instanceof Node ); // true Node – также является «абстрактным» классом, и служит основой для DOM-узлов.
alert( document.body instanceof EventTarget ); // true EventTarget – это корневой «абстрактный» класс для всего.


//Свойство «nodeType» Свойство nodeType предоставляет ещё один, «старомодный» способ узнать «тип» DOM-узла.
// elem.nodeType == 1 для узлов-элементов,
// elem.nodeType == 3 для текстовых узлов,
// elem.nodeType == 9 для объектов документа,

let elem2 = document.body;

// давайте разберёмся: какой тип узла находится в elem?
alert(elem2.nodeType); // 1 => элемент

// и его первый потомок...
alert(elem2.firstChild.nodeType); // 3 => текст

// для объекта document значение типа -- 9
alert( document.nodeType ); // 9



//Тег: nodeName и tagName

// for document
alert( document.tagName ); // undefined (не элемент)
alert( document.nodeName ); // #document

/*
//innerHTML: содержимое элемента - Свойство innerHTML позволяет получить HTML-содержимое элемента в виде строки.
alert( document.body.innerHTML ); // читаем текущее содержимое
document.body.innerHTML = 'Новый BODY!'; // заменяем содержимое
*/

//outerHTML: HTML элемента целиком - Свойство outerHTML содержит HTML элемента целиком. Это как innerHTML плюс сам элемент.

let div = document.querySelector('div');

// заменяем div.outerHTML на <p>...</p>
div.outerHTML = '<p>Новый элемент</p>'; // (*)

// Содержимое div осталось тем же!
alert(div.outerHTML); // <div>Привет, мир!</div> (**)


//nodeValue/data: содержимое текстового узла
let text = document.body.firstChild;
alert(text.data); // Привет

let comment = text.nextSibling;
alert(comment.data); // Комментарий

//textContent: просто текст - Свойство textContent предоставляет доступ к тексту внутри элемента за вычетом всех <тегов>.

// Срочно в номер! Марсиане атаковали человечество!
alert(news1.textContent);

/*
let name = prompt("Введите ваше имя?", "<b>Винни-пух!</b>");

elem4.innerHTML = name;
elem2.textContent = name;
*/

//Свойство «hidden» Атрибут и DOM-свойство «hidden» указывает на то, видим ли мы элемент или нет.
elems.hidden = true;

setInterval(() => elem6.hidden = !elem6.hidden, 1000);

