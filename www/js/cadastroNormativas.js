let input = document.querySelector('#input-file'),
    fileName = document.querySelector('#file-name');

input.addEventListener('change', function () {
    fileName.style = 'display:block'
    fileName.innerHTML = this.value;
});

document.querySelector('.cadastrar').addEventListener('click', cadastrarNormativa);

let response;

async function cadastrarNormativa() {
    let nomeinput = document.querySelector('#nome-input');
   let responseArea = document.querySelector('#response');
    if (nomeinput.value == '' || nomeinput.value == ' ' || input.value == '') {//SE ALGUM DOS CAMPOS ESTIVER VAZIO
        alert('Você deve selecionar um nome e um arquivo para cadastrar!')
    }else {

        //ANIMAÇÃO DO BOTAO
        document.querySelector('.cadastrar').style = 'animation:none';
        setTimeout(() => {
            document.querySelector('.cadastrar').style = 'animation: click 0.5s linear';
        }, 5)


        let formData = new FormData(document.querySelector('form'));


        let loadingCircle = function () {
            document.querySelector('.circle-loading').style = 'display:block';
        }


        upload(loadingCircle, formData).then((request) => {
            response = request.text().then((response) => {
                
                document.querySelector('.circle-loading').style = 'display:none';
                responseArea.innerHTML = '<div class="circle-loading" style="display: none;"></div>';
                responseArea.innerHTML += response;
            });
        })

    }




}

function upload(loading, formData) {
    loading();
    let request = fetch(`http://${HOST_ADDRESS}:8080/upload-file`, {
        method: 'POST',
        body: formData
    })

    return request;
}






//CHECKBOXES
let checkbox1 = document.querySelector('#checkbox1');
let checkbox2 = document.querySelector('#checkbox2');

checkbox2.addEventListener('click', () => {
    checkbox1.checked = false;
})
checkbox1.addEventListener('click', () => {
    checkbox2.checked = false;
})

