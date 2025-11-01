/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
var app = {
    // Application Constructor
    initialize: function() {
        document.addEventListener('deviceready', this.onDeviceReady.bind(this), false);
    },

    // deviceready Event Handler
    //
    // Bind any cordova events here. Common events are:
    // 'pause', 'resume', etc.
    onDeviceReady: function() {
        this.receivedEvent('deviceready');
         
    
    },

    // Update DOM on a Received Event
    receivedEvent: function(id) {
        var parentElement = document.getElementById(id);
        var listeningElement = parentElement.querySelector('.listening');
        var receivedElement = parentElement.querySelector('.received');

        listeningElement.setAttribute('style', 'display:none;');
        receivedElement.setAttribute('style', 'display:block;');

        console.log('Received Event: ' + id);
    }
     
};

app.initialize();



//ENVIO DO HEADER DO APLICATIVO
document.querySelector('body').innerHTML += `
<div class="behind-box">

</div>
<div class="lateral-menu">
        <!-- MENU DOS "CHEFES" DO APP -->
        <!-- <a href="./login.html">Corporações</a>
                    <a href="./login.html">História</a>
                    <a href="./login.html">Cadastrar normativa</a>
                    <a href="./login.html">Cadastrar evento</a>
                    <a href="./login.html">Sair<i class="fas fa-sign-out-alt" style="margin-left: 3vw"></i></a> -->

        <!-- MENU DOS MEMBROS E DA COMUNIDADE -->
        <!-- <a href="./login.html">Corporações</a>
                    <a href="./login.html">História</a>
                    <a href="./login.html">Sair<i class="fas fa-sign-out-alt" style="margin-left: 3vw"></i></a> -->
</div>
<header>
        <div>
                <img src="./img/menu-bars.png" class="menu-bars">
                <div style="width: 45%; display: flex; justify-content: flex-end;">
                       
                        <img src="./img/logo3.png" style="width: 125px;">
                </div>


        </div>


</header>`

//FUNÇÃO DEVE RECEBER O NOMDE DO ARQUIVO A SER BAIXADO COMO PARAMETRO
async function download(fileName) {
    console.log(fileName)
    let a = document.createElement('a');
    // let request = await fetch('http://192.168.0.3:8080/download/A Sangue Frio - Truman Capote.pdf')
    // let response = await request.blob();
    // url = window.URL.createObjectURL(response);
    a.href = `http://${HOST_ADDRESS}:8080/download/${fileName}`;
    document.body.appendChild(a);
    a.click();
}

function startLoading(circle_loading){
    circle_loading.style.display = 'block';
}

function stopLoading(circle_loading){
    circle_loading.style.display = 'none';
}

const HOST_ADDRESS = '127.0.0.1';


