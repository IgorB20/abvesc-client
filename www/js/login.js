const responseArea = document.querySelector('.response');
const button = document.querySelector('.button');
const email = document.querySelector('#email');
const senha = document.querySelector('#senha');



button.addEventListener('click', logar);




async function logar(){
    let dados = {
        email: email.value,
        senha : senha.value
    }
    let request = await fetch(`http://${HOST_ADDRESS}:8080/login`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(dados)
    })

    let success = await request.text();
    if(success == 'true'){
        window.location.href = './index.html';
    }else{
        responseArea.innerHTML = 'Usuário ou senha incorretos';
    }
    
}