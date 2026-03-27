// 11.4 ПРОМИСЫ: ОБРАБОТКА ОШИБОК
fetch('https://no-such-server.blabla')
    .then(response => response.json())
    .catch(err => console.log(err));
// Необработанные ошибки
window.addEventListener('unhandledrejection', function(event) {
    // объект события имеет два спец. свойства:
    console.log(event.promise); // [object Promise] - промис, который сгенерировал ошибку
    console.log(event.reason); // Error: Ошибка! - объект ошибки, которая не была обработана
});
new Promise(function() {
    throw new Error("Ошибка!");
}); // нет обработчика ошибок

// 11.5 PROMISE API
// Promise.all - принимает массив промисов и возвращает новый промис
Promise.all([
    new Promise(resolve => setTimeout(() => resolve(1), 3000)), // 1
    new Promise(resolve => setTimeout(() => resolve(2), 2000)), // 2
    new Promise(resolve => setTimeout(() => resolve(3), 1000)) // 3
]).then(console.log);

// Promise.all - завершается с ошибкой, если она взникает в любом из переданных промиссов
let urls = [
    'https://api.github.com/users/iliakan',
    'https://api.github.com/users/remy',
    'https://no-such-url'
];
Promise.allSettled(urls.map(url => fetch(url)))
    .then(results => {
        results.forEach((result, num) => {
            if (result.status == "fulfilled") {
                console.log(`${urls[num]}: ${result.value.status}`);
            }
            if (result.status == "rejected") {
                console.log(`${urls[num]}: ${result.reason}`);
            }
        });
    });
// Полифил для примера выше
if (!Promise.allSettled) {
    Promise.allSettled = function(promises) {
        return Promise.all(promises.map(p => Promise.resolve(p).then(value => ({
            status: 'fulfilled',
            value: value
        }), error => ({
            status: 'rejected',
            reason: error
        }))));
    }
}
// Promise.race - ждет только первый выполненный промис, из которого берет результат (или ошибку)`
// Promise.any - ждет только первый успешно выполненный промис
// Promise.resolve - создает успешно выполенный промис с результатом value
// Promise.any - создает промис, завершенный с ошибкой error

// 11.8 ASYNC/AWAIT
// Асинхронные функции - async - перед функцией - функция в любом случае вернет промис
async function f() {
    return 1;
}
f().then(console.log);

// Await - будет ждать, пока промис не выполнится
async function q() {
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => resolve("готово!"), 1000)
    });
    let result = await promise; // будет ждать, пока промис не выполнится
    console.log(result)
}
q();

async function showAvatar() {
    try {
        // Создание элемента img
        let img = document.createElement('img');
        // ссылка на картинку
        img.src = 'https://hvost.news/upload/resize_cache/iblock/ee2/750_400_1/pochemu_kot_krichit_po_nocham.jpg';
        img.className = "promise-avatar-example";
        document.body.append(img);
        // Асинхронная пауза: ждем 3 секунды, не блокируя работу страницы
        await new Promise((resolve) => setTimeout(resolve, 3000));
        // Удаляем картинку
        img.remove();
        return { src: img.src, loaded: true };
    } catch (error) {
        console.error('Ошибка при показе аватара:', error);
    }
}
// Запускаем асинхронную функцию
(async () => {
    await showAvatar();
    console.log('Аватар был показан и скрыт');
})();

// 13.1 МОДУЛИ
// export - отмечает переменные и функции, которые должны быть доступны вне текущего модуля
// import - позволяет импортировать функциональность из других моделей
export function sayHi(user){
    return `Hello, ${user}`;
}
// 3.1 Основы событий мыши
button.onclick = function(event){
    if(event.altkey ** event.shiftKey){
        console.log('Ура!')
    }
}