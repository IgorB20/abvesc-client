let nameInput = document.querySelector('#nome');
let emailInput = document.querySelector('#email');
let passwordInput = document.querySelector('#senha');

function getParametro(){
    let url = location.search;
    url = url.split('=');
   
    return url[1];
}


async function getDados(){
    let param = getParametro();
    let request = await fetch('http://127.0.0.1:8080/userData/'+param);
    let response = await request.json();
    
    nameInput.value = response.nome;
    email.value = response.email;
}


async function updateData(ev){
    ev.preventDefault();
    let uid = getParametro();
    let data ={
        nome:nameInput.value,
        email:emailInput.value,
        senha:passwordInput.value,
        uid:uid
    }
    console.log(data)
    let request = await fetch('http://127.0.0.1:8080/updateUser', {
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
    });
    let response = await request.text();
    console.log(response)
}

getDados();

document.querySelector('button').addEventListener('click', updateData)



