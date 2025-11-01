let lateralMenu = document.querySelector('.lateral-menu');
let menuBars = document.querySelector('.menu-bars');
let behindBox = document.querySelector('.behind-box');
let header = document.querySelector('header');
let body = document.querySelector('body');
let isHidden = true;


// window.addEventListener('scroll', ()=>{
//     console.log(window.scrollY)
// })

menuBars.addEventListener('click', ()=>{

    if(isHidden){
        show();
        behindBox.addEventListener('click', hidden);
    }else{
        hidden();
        
    }
   
})

function hidden(){
    isHidden = true;
    lateralMenu.style = "left:-60%;";
    behindBox.style = "display:none;";
    body.style = "overflow-y:auto"
}
function show(){
    isHidden = false;
    lateralMenu.style = "left:0;";
    behindBox.style = "display:block";
    body.style = "overflow-y:hidden;";
    

}


async function initMenu(){
   let request = await fetch(`http://${HOST_ADDRESS}:8080/menu`);
   let response = await request.text();
   try{

       response = JSON.parse(response);
    
       Object.values(response).forEach(item => {
           lateralMenu.innerHTML += `<a href="${item.path}">${item.op}</a>`
       })

   }catch(err){
       lateralMenu.innerHTML =  `
                    
                    <a href="./login.html">Logar<i class="fas fa-sign-in-alt"></i></a>
                    <a href="#">Corporações</a>
                    <a href="./index.html">Início</a>
                    <a href="./noticias.html">Notícias</a>
                    `
   }

}

initMenu();