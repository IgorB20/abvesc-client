
// function WebSocketTeste(){
//     let exemplo = new WebSocket('ws://192.168.0.3:3000');

//     exemplo.onopen = ()=>{
//         console.log("Conexão estabelecida");
//         exemplo.send('oi servidor');
//     }

//     exemplo.onmessage = (msg)=>{
//         console.log(msg.data);
//         // document.querySelector('.eventos-title h2').innerHTML = msg.data;
//     }

// }


// WebSocketTeste();

// function isJson(value){
//     try{
//         return JSON.parse(value);
//     }catch(err){
//         return false;
//     }
// }








// let a = document.createElement('a');//ELEMENTO TEM QUE SER GLOBAL, DEVE APENAS SER CRIADO UMA VEZ


// //FUNÇÃO DEVE RECEBER O NOMDE DO ARQUIVO A SER BAIXADO COMO PARAMETRO
// async function download(fileName) {
//     let a = document.createElement('a');
//     // let request = await fetch('http://192.168.0.3:8080/download/A Sangue Frio - Truman Capote.pdf')
//     // let response = await request.blob();
//     // url = window.URL.createObjectURL(response);
//     a.href = `http://${HOST_ADDRESS}:8080/download/${fileName}`;
//     document.body.appendChild(a);
//     a.click();
// }




let titles = [ 'Apostilas','Notas Técnicas', 'Em Consulta Pública', 'Normativas'];
let subtitles = ['normativas sob análise', 'normativas prontas', 'clique para baixar', 'clique para visualizar'];
// let classes = ['.normativas-votacao', '.normativas-analise', '.normativas-prontas'];
let icons = ['fa-file-pdf', 'fa-file-pdf', 'fa-file-download', 'fa-file-download']//ordem dos icones dos itens das listas
let functions = ['download', 'download', 'download', 'download']//funções na ordem que serão utilizadas pelas
let normativasBox = document.querySelectorAll('.card');
let normativasList;
console.log(normativasBox)



// classes.forEach(classe => {
//     listasNormativas.push(document.querySelector(classe));
// })

/*método que busca as instrucoes normativas e as coloca em suas respectivas listas,
     as listas de instruções em votação, em analise e prontas
*/
async function initListasNormativas() {
    let normativas;
    normativasBox.forEach(async (lista, i) => {
    
        
        //HEADER DA LISTA
        lista.innerHTML += `
                                <div class="card-header">
                                    <div>
                                        <h1>${titles[i]}</h1>
                                        <p>${subtitles[i]}</p>
                                    </div>
                                    <i class="fas fa-sort-down"></i>
                                </div>
                                <div class="card-list">
                                </div>`;
        normativasList = document.querySelectorAll('.card-list');
        switch (i) {

            case 2://normativas em consulta publica

                normativas = await getNormativasSobAnalise();
                
                if (normativas.length == 0) {
                    lista.style.display = 'none'
                } else {
                    Object.values(normativas).forEach(norma => {
                        
                        normativasList[i].innerHTML += `<li onclick="${functions[i]}('${norma.path}')">${norma.nome} <i class="fas fa-file-pdf"></i></li>`
                    })
                    document.querySelector('#em-consulta-publica .card-header div').innerHTML += '<span id="warning"><i class="fas fa-exclamation-circle"></i>as sugestões deverão ser enviadas para os representantes do cotec da sua regional</span>'
                }
                break;

            case 3://normativas pronta

                normativas = await getNormativasProntas();
                
                if (normativas.length == 0) {
                    lista.style.display = 'none'
                } else {
                    Object.values(normativas).forEach(norma => {
                        
                        normativasList[i].innerHTML += `<li onclick="${functions[i]}('${norma.path}')">${norma.nome} <i class="fas fa-file-pdf"></i></li>`
                    })
                }
                break;
            case 0://apostilas

                apostilas = await getApostilas();
             
                if (apostilas.length == 0) {
                    lista.style.display = 'none'
                } else {
                    Object.values(apostilas).forEach(file => {
                        // normativasList[i].innerHTML += `<li onclick="download('${file.path}')">${file.nome} <i class="fas fa-file-pdf"></i></li>`
                        normativasList[i].innerHTML += `<li onclick="download('${file.path}')">${file.nome} <i class="fas fa-file-pdf"></i></li>`
                    })
                }
                break;
            case 1://notas técnicas

                notas_tecnicas = await getNotasTecnicas();
                if (notas_tecnicas.length == 0) {
                    lista.style.display = 'none'
                } else {
                    Object.values(notas_tecnicas).forEach(file => {
                        normativasList[i].innerHTML += `<li onclick="download('${file.path}')">${file.nome} <i class="fas fa-file-pdf"></i></li>`
                    })
                }
                break;

        }

    })



}

async function getNormativasProntas() {
    let request = await fetch(`http://${HOST_ADDRESS}:8080/normativas/3`);
    let response
    try{
        response = await request.json();
        return response
    }catch(err){
        response = [];
    }
    return response
}

async function getNormativasSobAnalise() {
    let request = await fetch(`http://${HOST_ADDRESS}:8080/normativas/2`);
    let response
    try{
        response = await request.json();
        return response
    }catch(err){
        response = [];
    }
    return response
}

async function getApostilas() {
    let request = await fetch(`http://${HOST_ADDRESS}:8080/apostilas`);
    let response
    try{
        response = await request.json();
        return response
    }catch(err){
        response = [];
    }
    return response
}

async function getNotasTecnicas() {
    let request = await fetch(`http://${HOST_ADDRESS}:8080/notas-tecnicas`);
    let response
    try{
        response = await request.json();
        return response
    }catch(err){
        response = [];
    }
    return response
}




async function redirect(page) {
    //envia via url o id da normativa como parametro
    window.location = page
}
initListasNormativas();

async function getEvents() {
    let eventos_area = document.querySelector('.events-list');
    let request = await fetch(`http://${HOST_ADDRESS}:8080/eventos`);
    let response;

    response = await request.json();
    console.log(response)

    if (response.length == 0) {
        console.log('nenhum evento cadastrado');
        eventos_area.innerHTML += 'Nenhum evento cadastrado';
    } else {
        Object.values(response).forEach(item => {
            let date = new Date(item.data);
            let dd = date.getDate();
            let mm = date.getMonth() + 1;
            let yy = date.getFullYear();
            if(dd < 10) dd = '0'+dd;
            if(mm < 10) mm = '0'+mm;

            eventos_area.innerHTML += `<li onclick="redirect('http://${HOST_ADDRESS}:8080/evento.html?idevento=${item.idevento}')">${item.nome} - ${dd}/${mm}/${yy}</li>`
          
        })
    }

}

getEvents();