
let circle_loading = document.querySelector('.circle-loading');
let button_cadastrar = document.querySelector('.cadastrar');

let title_input = document.querySelector('#title-input');
let description_input = document.querySelector('#description-input');
let data_input = document.querySelector('#data-input');
let time_input = document.querySelector('#time-input');
let location_input = document.querySelector('#location-input');

button_cadastrar.addEventListener('click', cadastrarEvento)

console.log(HOST_ADDRESS)

async function cadastrarEvento(){
    document.querySelector('#response-message').innerHTML='';
    // let json = {
    //     title : title_input.value,
    //     description : description_input.value,
    //     data : data_input.value,
    //     time : time_input.value,
    //     location : location_input.value
    // }
    let form = new FormData(document.querySelector('form'));
    let request = fetch(`http://${HOST_ADDRESS}:8080/upload-evento`, {
        method : 'POST',
        body : form
    }).then(async (request)=>{
        //STOP LOADING
        stopLoading(circle_loading);
        let response = await request.text();
        document.querySelector('#response-message').innerHTML = response;
        console.log(response);
    })
    //START LOADING
    startLoading(circle_loading);
}


// function startLoading(){
//     circle_loading.style.display = 'block';
// }

// function stopLoading(){
//     circle_loading.style.display = 'none';
// }