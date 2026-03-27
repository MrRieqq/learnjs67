 // Объекты

let user1 = new Object(); // синтаксис "конструктор объекта"
let user2 = {}; // синтаксис "литерал объекта"

let user = {
    name: "John", // Под ключом "name" хранится значение "John"
    age: 30 // Под ключом "age" хранится значение "30"
}
alert(user.name)

 user.isAdmin = true;

 delete user.age;
 console.log(user.age);

const user3 = {
    name: "John"
};

user.name = "Pepe";
console.log(user.name);

//
let user4 = {};

 // присваивание значения свойству
 user4["likes birds"] = true;

 // получение значения свойству
console.log(user4["likes birds"]);

// удаление свойства
delete user4["likes birds"];

// пустой вывод после удаления
console.log(user4);

let user5 = {
    name: "John",
    age: 30
};

let key = prompt("Что вы хотите узнать о пользователе(отце кирилла)", "name");

// доступ к свойству через переменную
console.log(user5[key]);
// вычисляемые свойства
let fruit = prompt("Какой фрукт купить?", "apple");

let bag = {
    [fruit]: 5,
}
console.log(bag.apple);

// свойство из переменной

function makeUser(name,age) {
    return{
        name:name,
        age:age
    };
}
let user6 = makeUser("John",30);
console.log(user6.name);
console.log(user6.age);

// цикл for...in


 let user7={
     name: "John",
     age: 30,
     isAdmin: true
 };

 for (let key in user7) {
     // ключи
     console.log(key);
     // значение ключей
     console.log(user7[key]);
 }

let user8 = {
     name: "John",
     surname: "John",
};
 user8.age = 25;
 for(let prop in user8) {
     console.log(prop);
 }

// Копирование объектов и ссылки

 let user9 = {name: "John"}
 let admin = user9;
 admin.name = "pipa"; // изменено по ссылку из переменной admin
 console.log(admin.name);// pipa, изменения видны по ссылке из переменной user9

 // клонирование и объединение, object.assign
let user10 = {
    name: "John",
    age: 30
};
let clone = {}; // новый пустой объект

 //скопируем все свойства user  него
for (let key in user10) {
    clone[key] = user10[key]
}
 // теперь clone полностью независимый объект с тем же содержимым
 clone.name = "pipaz"; // изменим в нем данные

 console.log(user10.name);

 //object.assign
 let user11 = {
     name: "John",
 };

 let permissions1 = {canView: true}
 let permissions2 = {canEdit: true}

 // копируем все свойства из permissions1 и permissions2 в user
 Object.assign(user11, permissions1, permissions2);

 console.log(user11);

 // вложенное клонирование
 let user12 = {
     name: "John",
     sizes: {
         height: 182,
         width: 51,
     }
 };

 let clone1 = Object.assign({},user12);
 console.log(user12.sizes === clone1.sizes); // true, тот же объект

 //user12 и clone1 обладают общим свойством sizes
 user12.sizes.width++; // изменяем свойства в первом объекте
 console.log(clone1.sizes.width); // 52, видим результат в другом

 // методы объекта, "this"
 // примеры методов
 let user13 = {
     name: "John",
     age: 30
 }
 user13.sayHi = function () {
     console.log("Привет!");
 };
 user13.sayHi(); // привет!

 // эти объекты делают одно и то же
 user14={
     sayHi: function () {
         console.log("привет")
     }
 }
 // сокращённая запись
 user14 = {
     sayHi () { //то же самое, что и "sayHi: function()"
         console.log("Привет")
    }
 }

 let user15 = {
     name: "John",
 };
 let admin1 ={
     name: "admin",
 }
 function sayHi(){
     console.log(this.name);
 }

 // используем одну и ту же функцию в двух объектах
 user.f = sayHi;
 admin.f = sayHi;

 // эти вызовы имеют разное значение this
 // "this" внутри функции - это объект "перед точкой"
 user15.f(); // JOhn (this==user)
 admin1.f() // admin (this==admin)

 admin1['f'](); // admin (нет разницы между использованием точки или кв. скобок для доступа к obj)