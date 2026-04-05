function loadPage(page){

let content = document.getElementById("content")

if(page === "home"){
content.innerHTML = `
<h2>🏠 Главная</h2>
<p>Добро пожаловать в AI Study Helper!</p>
`
}

if(page === "explain"){
content.innerHTML = `
<h2>📚 Объяснить тему</h2>
<input id="topic" placeholder="Введите тему...">
<button onclick="explain()">Объяснить</button>
<div id="answer"></div>
`
}

if(page === "notes"){
content.innerHTML = `
<h2>📝 Конспекты</h2>
<p>Здесь будут ваши конспекты</p>
`
}

if(page === "tests"){
content.innerHTML = `
<h2>❓ Тест</h2>
<p>Как расшифровывается ИИ?</p>

<label><input type="radio" name="q"> Искусственный интеллект</label><br>
<label><input type="radio" name="q"> Интернет интерфейс</label><br>

<button onclick="checkTest()">Проверить</button>
<div id="result"></div>
`

}

function explain(){

let topic = document.getElementById("topic").value

document.getElementById("answer").innerHTML =
"🤖 Объяснение темы: " + topic

}

function checkTest(){

let answer = document.querySelector('input[name="q"]:checked')

if(answer){
document.getElementById("result").innerHTML = "✅ Правильно!"
}else{
document.getElementById("result").innerHTML = "❌ Выберите ответ"
}

}
}