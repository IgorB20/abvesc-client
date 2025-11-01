
async function scraping(){
    let response;
    
    //função que mostra a tela de carregamento
    let loadingCircle = function () {
        document.querySelector('#circle-loading-display').style = 'display:flex';
    }
    // let request = await fetch('http://192.168.0.3:8080/scraping');
    // let response = await request.json();
    // console.log(response);
    
    getNoticias(loadingCircle).then((request)=>{
        response = request.json().then((response)=>{
            document.querySelector('#circle-loading-display').style = 'display:none'

            Object.values(response).forEach(item=>{
                document.querySelector('main').innerHTML += `
                <div class="card">
                <div>
                        <span class="titulo item">${item.titulo}</span>
                        <p class="resumo item">${item.resumo}</p>
                </div>
                    
                    ${item.image}
                    <div class="data item">${item.data}</div>
                 </div>
                `
            })
        })
    })
   

    
}

scraping();

function getNoticias(loading){
    loading();
    let request;
    request = fetch(`http://${HOST_ADDRESS}:8080/scraping`);
    return request;
}





