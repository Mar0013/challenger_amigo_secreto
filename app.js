const inputAmigo = document.getElementById("amigo");
const listaAmigos =[];
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");


function agregarAmigo(){

        const nombreAmigo = inputAmigo.value.trim();


      if (nombreAmigo ===''){
        alert('Por favor, ingresa un nombre.');
        return;
      };

    listaAmigos.push(inputAmigo.value);

    console.log(listaAmigos); 

    ulListaAmigos.innerHTML += `<li>${inputAmigo.value}</li>` 
};

function sortearAmigo(){
        if(listaAmigos.length<2){
                alert('Agrega al menos 2 amigos para poder sortear.');
                return;
        }

        const random = Math.floor(Math.random() * listaAmigos.length);
        const amigoSecreto = listaAmigos[random];
        ulResultado.innerHTML = `<li>El amigo secreto es: ${amigoSecreto}</li>`;

};