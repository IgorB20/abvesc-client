//  import download from './home.js';

 let idNormativa
 let title = document.querySelector('main section h2');
 let downloadArea = document.querySelector('.header');
 let dataLimite = document.querySelector('.limit-date');
 let votingButtonsArea = document.querySelector('.voting-buttons-area');


 //função que pega o parametro que veio atráves da url
 function setParametro(){
     let parametro = window.location.search; 
     let letras = parametro.split('');
     letras.forEach((item,i) => {
         if(item == '='){
            idNormativa = parametro.substring(i+1)
         }
     });


     
   init();
}
setParametro();

async function init(){
    
    let request = await fetch(`http://${HOST_ADDRESS}:8080/normativa-sob-votacao/${idNormativa}`);
    let response = await request.json();
    title.innerHTML = response.nome;
    console.log(response)
    downloadArea.addEventListener('click', ()=>{download(response.path)})//adiciona evento de download
    votingButtonsArea.innerHTML = response.iconsOrNot;
   
    // let data = new Date(response.data_limite);
    // dataLimite.innerHTML +=
    //  `${data.getDate()}/${data.getMonth()+1}/${data.getFullYear()} ${data.getHours()}:${data.getMinutes()}:${data.getSeconds()}`;
    
     document.querySelector('main section').innerHTML += response.end_voting;
}


async function votar(voto){
    let dados = {
        voto : voto,
        idNormativa: idNormativa
    }
    let request = await fetch(`http://${HOST_ADDRESS}:8080/votar`,{
        method: 'POST',
        headers: {'Content-type' : 'application/json'},
        body: JSON.stringify(dados)
    })
    let response = await request.text();
    document.querySelector('.voting-buttons-area').innerHTML = response;
}

async function encerrarVotacao(){
    let request = await fetch(`http://${HOST_ADDRESS}:8080/encerrar_votacao/${idNormativa}`);
    let response = await request.json();
    console.log(response)

    document.querySelector('#contra').innerHTML = response.contra+'%';
    document.querySelector('#afavor').innerHTML = response.afavor+'%';
    document.querySelector('.result-message').innerHTML = response.message
    document.querySelector('button').style.display = 'none';
}

//GAMBIARRA POIS O CODIGO TENTAVA ADIDIONAR OS EVENT LISTENER UM POUCO ANTES DA PAGINA ESTAR COMPLETAMENTE CARREGADA
    setTimeout(()=>{
        //ARRUMAR ESSE EVENT LISTENER DO BOTAO AQUI
        document.querySelector('button').addEventListener('click', encerrarVotacao)
        document.querySelector('.fa-check-circle').addEventListener('click', ()=>{votar(1)})//voto a favor representado por 1
        document.querySelector('.fa-times-circle').addEventListener('click', ()=>{votar(0)})//voto contra representado por 0
        
    }, 1000)





