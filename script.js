let intervaloRelogio;

// ================= SAUDAÇÃO =================
function Saudacao(){
    let agora = new Date();
    let hora = agora.getHours();
    let mensagem ="";

    if (hora < 12){
        mensagem = "Bom Dia!";
    }
    else if(hora < 18){
        mensagem ="Boa Tarde!";
    }
    else{
        mensagem = "Boa Noite!";
    }

    document.getElementById("saudacao").innerText = mensagem;
}

Saudacao();


// ================= DATA =================
function MostrarData(){
    let agora = new Date();
    let dia = agora.getDate();
    let mes = agora.getMonth() + 1;
    let ano = agora.getFullYear();

    document.getElementById("dataatual").innerHTML =
        "Data Atual: " + dia + "/" + mes + "/" + ano;
}

MostrarData();


// ================= RELÓGIO TEMPO REAL =================
function AtualizarRelogio(){
    let agora = new Date();

    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    // Zero à esquerda
    if(horas < 10) horas = "0" + horas;
    if(minutos < 10) minutos = "0" + minutos;
    if(segundos < 10) segundos = "0" + segundos;

    document.getElementById("relogio").innerHTML =
        horas + ":" + minutos + ":" + segundos;
}

// Atualiza a cada segundo
intervaloRelogio = setInterval(AtualizarRelogio, 1000);


// Pausar relógio
function PausarRelogio(){
    clearInterval(intervaloRelogio);
}



// ================= MOSTRAR NOME =================
function MostrarNome(){

    let nomeInput = document.getElementById("nome");
    let nome = nomeInput.value.trim();

    // Validação se está vazio
    if(nome === ""){
        document.getElementById("nomeformatado").innerHTML =
            "<span class='erro'>Digite um nome!</span>";
        return;
    }

    let nomeMaiusculo = nome.toUpperCase();

    document.getElementById("nomeformatado").innerHTML =
        "Olá, " + nomeMaiusculo;
}



// ================= BOTÃO LIMPAR =================
function Limpar(){
    document.getElementById("nome").value = "";
    document.getElementById("nomeformatado").innerHTML =
        "Seu nome será exibido aqui";
    document.getElementById("contador").innerHTML = "";
}



// ================= CONTADOR DE CARACTERES =================
document.getElementById("nome").addEventListener("input", function(){

    let quantidade = this.value.length;

    document.getElementById("contador").innerHTML =
        "Caracteres digitados: " + quantidade + "/15";

    // Desativar botão se vazio
    document.getElementById("btnEnviar").disabled =
        quantidade === 0;
});



// ================= SORTEAR =================
function Sortear() {
    let numero = Math.floor(Math.random() * 100) + 1;
    document.getElementById("numero").innerHTML =
        "Número Sorteado: " + numero;
}



// ================= MUDAR COR =================
function MudarCor(){
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);

    document.body.style.backgroundColor =
        "rgb(" + r + "," + g + "," + b + ")";
}