// let idEvento;

function getParametro(){
    // let parametro = window.location.search; 
    // let letras = parametro.split('');
    // letras.forEach((item,i) => {
    //     if(item == '='){
    //        idEvento = parametro.substring(i+1)
    //     }
    // });
    return location.search.split('=')[1]

    // document.querySelector('body').innerHTML = 'Esté é o evento de id: '+idEvento;
}

async function getEvent(){
    let request = await fetch(`http://${HOST_ADDRESS}:8080/evento/${getParametro()}`);
    let response = await request.json();
    console.log(response);
    
    let date = new Date(response.data);
    let dd = date.getDate();
    let mm = date.getMonth() + 1;
    let yy = date.getFullYear();
    if(dd < 10) dd = '0'+dd;
    if(mm < 10) mm = '0'+mm;
    let h = date.getHours()+1;
    let m = date.getMinutes()
    
        document.querySelector('main').innerHTML = `
        <h1>${response.nome}</h1>
        <p>${response.descricao} </p>
        <div class="event-info">
            <span class="data">Data: ${dd}/${mm}/${yy}</span>
            <span class="local">Local: ${response.local}</span>
            <span class="horario">Horário de início: ${h}:${m}</span>
            
        </div>
        
        
    `

    if(response.delete_event != 'empty'){
        console.log('cucucu')
        document.querySelector('main').innerHTML += `
        <div class="delete-event-area">
            ${response.delete_event}
        </div>
        `
    }
    if(response.arquivo == 'null'){
        return
    }else{
        document.querySelector('.event-info').innerHTML += `<span style="margin-top: 5vh;" class="arquivo_download" onclick="download('${response.arquivo}')">Download de arquivo indexado <i class="fas fa-file-download"></i></i></span>`
    }

  
    
}
getEvent();



async function deleteEvent(idevento){
    let request = await fetch(`http://${HOST_ADDRESS}:8080/delete-event/`+idevento);
    let response = await request.text();
    if(response == 'true'){
        alert('Evento excluido com sucesso!')
        window.location.href = `http://${HOST_ADDRESS}:8080/index.html`;
    }else{
        alert('Erro ao excluir evento')
    }

    //START LOADING
}

