//fatch - продолжение
//заголовки  ответа
async function fetchCommnents(){
    try {

        let response = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/comments');


        //получить один заголовок
        console.log(response.headers.get('Content-Type'));

        //переработать все заголовки
        for (let [key, value] of response.headers) {
            console.log(`${key}=${value}`);
        }
    }catch(error){
        console.error('Ошибка:',error);

    }

}
fetchCommnents();

//POST - ЗАПРОСЫ
(async () =>{
    let user = {
        name: 'John',
        surname:'Smith'
    }

    let response = await fetch ('/article/fetch/post/user',{
        method:'POST',
        headers:{
            'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify(user)
    });
    let result = await response.json();
    console.log(result.message);
})();

//Отправка изображения
canvasElem.onmousemove = function (e) {
    let ctx = canvasElem.getContext('2d');
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();
};

async function submit() {
    let blob = await new Promise ( resolve => canvasElem.toBlob(resolve, 'image/png'));
    let response = await fetch ('/article',{
        method:'POST',
        body:blob
    });
    let result = await response.json();
    console.log(result.message);
}


//FormData

formElem.onsubmit =async (e) =>{
    e.preventDefault();

    let response = await fetch('/article',{
        method:'POST',
        body:new FormData(formElem)
    });

    let result = await response.json();
    console.log(result.message);
}

//form data можно перебирать используя цикл for of
let formData =new FormData();
formData.append('key1', 'value1');
formData.append('key2', 'value2');

//список пар ключ/значение
for(let [name,value]of formData){
    console.log(`${name}= ${value}`);
}

//отправка формы с файлом
formElem1.onsubmit = async (e) =>{
    e.preventDefault();

    let response = await fetch ('https://httpnbin.org/post',{
        method: 'POST',
        body: new FormData(formElem1)
    });
    let result = await response.json();
    console.log(result.message);
}

// отправка формы с blob-данными
canvasElem1.onmousemove= function (e) {
    // получаем контекст рисования (2d) для элемента canvas
    let ctx = canvasElem1.getContext('2d');
    // создаем линию от текущей позиции "пера" до координат курсора мыши
    ctx.lineTo(e.clientX, e.clientY);
    // отрисовываем линию
    ctx.stroke()
}
async function submit1(){
    let imageBlob = await new Promise (resolve => canvasElem1.toBlob(resolve, 'image/png'));

    let formData = new FormData();
    formData.append("firstName", "John");
    formData.append("image", imageBlob,"image.png");

    let response = await fetch ('/article/image',{
        method:'POST',
        body: formData
    });
    let result = await response.json();
    console.log(result.message);
}



