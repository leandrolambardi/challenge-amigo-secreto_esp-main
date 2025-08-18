// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
function agregarAmigo(){
const nombre = document.querySelector('input').value;
if(nombre === ""){
alert("Por favor, inserte un nombre");
return;}
amigos.push(nombre);
console.log("Amigos actuales:", amigos);
document.querySelector('input').value = "";}

function actualizarLista(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);}}

function sortearAmigo(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    
    let largoLista = amigos.length;
    if(largoLista==0){alert("No hay amigos para sortear");return}
    
    let indiceRandom = Math.floor(Math.random()*largoLista);
    console.log(indiceRandom);
    const listaResul = document.getElementById("resultado");
    const li2 = document.createElement("li");
    li2.textContent = `El amigo secreto sorteado es: ${amigos[indiceRandom]}`;
    listaResul.appendChild(li2);
    console.log(`El amigo secreto sorteado es: ${amigos[indiceRandom]}`);
    amigos.splice(indiceRandom,1);
}