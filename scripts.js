
let usuarios = [];

function nomeValido(nome) {
    return nome.trim().split(" ").length >= 2;
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function cpfValido(cpf) {
    cpf = cpf.replace(/\D/g, "");

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf[i - 1]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    if (resto >= 10) resto = 0;
    if (resto !== parseInt(cpf[9])) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf[i - 1]) * (12 - i);
    }

    resto = (soma * 10) % 11;
    if (resto >= 10) resto = 0;

    return resto === parseInt(cpf[10]);
}

function maiorDeIdade(data) {
    let nasc = new Date(data + "T00:00:00");
    let hoje = new Date();

    let idade = hoje.getFullYear() - nasc.getFullYear();
    let mes = hoje.getMonth() - nasc.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }

    return idade >= 18;
}

function senhaValida(senha) {
    const temNumero = /\d/.test(senha);
    const temLetra = /[a-zA-Z]/.test(senha);
    const temCaracter = /[@]/.test(senha);

    return senha.length >= 8 && temNumero && temLetra && temCaracter;
}

function setSucesso(input) {
    input.classList.remove("erro");
    input.classList.add("sucesso");
}

function setErro(input, msg) {
    input.classList.remove("sucesso");
    input.classList.add("erro");
    console.log(msg);
}

function mascararCPF(cpf) {
    cpf = cpf.replace(/\D/g, "");
    return `${cpf.slice(0,3)}.***.***-**`;
}

function renderizarLista() {
    const lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach(user => {
        let li = document.createElement("li");

        li.innerHTML = `
            <strong>${user.nome}</strong>
            <span>CPF: ${mascararCPF(user.cpf)}</span>
            <span>Email: ${user.email}</span>
        `;

        lista.appendChild(li);
    });
}

document.getElementById("cpf").addEventListener("input", function (e) {
    let v = e.target.value.replace(/\D/g, "").slice(0, 11);

    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    e.target.value = v;
});

function cadastrar() {
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const cpf = document.getElementById("cpf");
    const nascimento = document.getElementById("nascimento");
    const senha = document.getElementById("senha");

    let valido = true;

    if (!nomeValido(nome.value)) {
        setErro(nome, "Nome inválido");
        valido = false;
    } else setSucesso(nome);

    if (!emailValido(email.value)) {
        setErro(email, "Email inválido");
        valido = false;
    } else setSucesso(email);

    if (!cpfValido(cpf.value)) {
        setErro(cpf, "CPF inválido");
        valido = false;
    } else setSucesso(cpf);

    if (!maiorDeIdade(nascimento.value)) {
        setErro(nascimento, "Menor de idade");
        valido = false;
    } else setSucesso(nascimento);

    if (!senhaValida(senha.value)) {
        setErro(senha, "Senha fraca");
        valido = false;
    } else setSucesso(senha);

    if (!valido) return;

    usuarios.push({
        nome: nome.value,
        email: email.value,
        cpf: cpf.value,
        senha: senha.value
    });

    renderizarLista();

    document.querySelectorAll("input").forEach(i => {
        i.value = "";
        i.classList.remove("sucesso");
    });
}