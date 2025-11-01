let nomeInput = document.querySelector('#nome-input');
let emailInput = document.querySelector('#email-input');
let userTypeInput = document.querySelector('#user-type');
let circle = document.querySelector('.circle-loading');
console.log(circle)
div_response = document.querySelector('#response-message');

async function cadastrarUsuario(){
    let data = {
        nome : nomeInput.value,
        email : emailInput.value,
        userType : userTypeInput.value
    }
    console.log(data)
    let response;
    fetch(`http://${HOST_ADDRESS}:8080/cadastro`,{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
    }).then(async (request)=>{
        stopLoading(circle)
        response = await request.text();
        div_response.innerHTML=response;
    })

    startLoading(circle);
}

document.querySelector('.cadastrar').addEventListener('click', cadastrarUsuario);