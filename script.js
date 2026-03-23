let nome = document.getElementById("nome")
let email = document.getElementById("email")
let mensagem = document.getElementById("mensagem")
const form = document.getElementById("contactform")



//roda quando o botao no contanto é clicado
form.addEventListener("submit",(e) =>
{

    if(nome.value === ""){
        alert("Nome obrigatório")
        //impede que a pagina recarrege 
        e.preventDefault()
    }
    
    //verifica se '@' está na primeira posição, se tem '@' e '.' no text, se o '.' tem no minimo 1 de distancia do '@', se termina com '.com'.
    else if (email.value.indexOf("@") < 1 || email.value.indexOf(".") < email.value.indexOf("@") +2 || email.value.indexOf("com",email.value.indexOf(".")) === -1 )  {
        e.preventDefault()
        alert("Email inválido")

    }
    
    else if(mensagem.value === ''){
        e.preventDefault()
        alert("Mensagem obrigatório")
    }
    else{ 
        alert("Mensagem enviada com sucesso!")
        //limpa o formulario
        form.reset()
    }

})