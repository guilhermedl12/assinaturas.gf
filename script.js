const unidades = {
    UBF: {
        empresa: "Vale Verde Empreendimentos Agrícolas Ltda.",
        endereco: "RN-062, km 09 - Baía Formosa/RN - CEP 59194-000",
        telefone: "+55 62 3413-7723"
    },
    UAN: {
        empresa: "Anicuns S/A Álcool e Derivados",
        endereco: "Rodovia GO-156, km 06, s/n – Zona Rural, Anicuns/GO - CEP 76170-000",
        telefone: "+55 62 3413-7700"
    },
    UIT: {
        empresa: "Vale Verde Empreendimentos Agrícolas Ltda.",
        endereco: "GO-336, km 16 – Itapaci/GO - CEP 76360-000",
        telefone: "+55 62 3413-7749"
    },
    UTP: {
        empresa: "Vale Verde Empreendimentos Agrícolas Ltda.",
        endereco: "GO-156, km 55 – Itapuranga/GO - CEP 76680-000",
        telefone: "+55 62 3413-7773"
    },
    USJ: {
        empresa: "Vale Verde Empreendimentos Agrícolas Ltda.",
        endereco: "Rod. Júlio Antônio Basso – Rio das Pedras/SP - CEP 13390-000",
        telefone: "+55 62 3413-7785"
    },
    UAV: {
        empresa: "Usina Álcool Verde",
        endereco: "Rodovia BR-317, km 59 – Capixaba/AC - CEP 69922-000",
        telefone: "+55 68 3224-1205"
    },
    GYN: {
        empresa: "Escritório Goiânia",
        endereco: "R. Terezina, 380 - Alto da Glória, Goiânia/GO, CEP 74815-715",
        telefone: "+55 62 3121-0595"
    }
};


const elementos = {
    form: document.getElementById("form-assinatura"),
    nome: document.getElementById("nome"),
    cargo: document.getElementById("cargo"),
    departamento: document.getElementById("departamento"),
    emailUsuario: document.getElementById("emailUsuario"),
    unidade: document.getElementById("unidade"),
    ramal: document.getElementById("ramal"),
    mostrarTelefone: document.getElementById("mostrarTelefone"),
    assinatura: document.getElementById("assinatura"),
    preview: document.getElementById("preview-section"),
    mensagem: document.getElementById("mensagem"),
    copiar: document.getElementById("copiar-assinatura"),
};

function gerarAssinatura(evento) {
    evento.preventDefault();

    const nome = elementos.nome.value;
    const cargo = elementos.cargo.value;
    const departamento = elementos.departamento.value;
    const emailUsuario = elementos.emailUsuario.value;
    const unidade = elementos.unidade.value;
    const ramal = elementos.ramal.value;
    const mostrarTelefone = elementos.mostrarTelefone.checked;

    if (!emailUsuario || !unidade || !nome || !cargo || !departamento) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    const email = emailUsuario + "@grupofarias.com.br";
    const dados = unidades[unidade];

    const telefoneHTML = mostrarTelefone
        ? `📞 ${dados.telefone}${ramal ? " | Ramal " + ramal : ""}<br>`
        : "";

    elementos.assinatura.innerHTML = `
    <table cellpadding="0" cellspacing="0" style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#1a1a1a; line-height: 1.4;">
        <tr>
            <td style="padding-right:16px; vertical-align:middle;">
                <img src="img/Logo_Endosso.png" width="120" style="display:block; max-width:120px;">
            </td>
            <td style="border-left:2px solid #d4af37; padding-left:16px;">
                <strong style="font-size:14px; color:#000;">${nome}</strong><br>
                <span style="color:#555; font-weight:500;">${cargo}</span><br>
                <span style="color:#777;">${departamento}</span><br><br>

                ${telefoneHTML}
                ✉️ <a href="mailto:${email}" style="color:#1a1a1a; text-decoration:none;">${email}</a><br><br>

                <strong style="color:#000;">${dados.empresa}</strong><br>
                📍 <span style="color:#444;">${dados.endereco}</span><br><br>

                <span style="font-size:10px; font-style:italic; color:#2e7d32; font-weight:500;">
                    🌱 Preservar hoje é honrar as próximas gerações. Este e-mail não precisa ser impresso.
                </span>

                <div style="margin-top:10px; font-size:9.5px; color:#777; line-height:1.3; border-top:1px dashed #ddd; padding-top:8px; max-width:420px;">
                    <strong>Aviso de Confidencialidade e LGPD</strong><br>
                    Esta mensagem e seus anexos podem conter informações confidenciais e/ou dados pessoais, protegidos pela Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD). O uso, acesso, divulgação ou cópia não autorizados são proibidos. Caso você não seja o destinatário desta mensagem, por favor, comunique o remetente e exclua este e-mail imediatamente.
                </div>
            </td>
        </tr>
    </table>`;

    elementos.preview.hidden = false;
    elementos.mensagem.textContent = "";
    
    window.scrollTo({
        top: elementos.preview.offsetTop,
        behavior: "smooth"
    });
}


function copiarAssinatura() {
    if (!elementos.assinatura.innerHTML.trim()) {
        alert("Gere a assinatura primeiro.");
        return;
    }

    const range = document.createRange();
    const selecao = window.getSelection();
    range.selectNode(elementos.assinatura);
    selecao.removeAllRanges();
    selecao.addRange(range);

    document.execCommand("copy");
    selecao.removeAllRanges();

    elementos.mensagem.textContent = "Assinatura copiada! Agora é só colar no seu e-mail ✅";
}

elementos.form.addEventListener("submit", gerarAssinatura);
elementos.copiar.addEventListener("click", copiarAssinatura);
document.getElementById("abrir-webmail").addEventListener("click", () => {
    window.open("https://outlook.com/grupofarias.com.br", "_blank", "noopener,noreferrer");
});

const tutorial = document.getElementById("tutorial-assinatura");
const abrirTutorial = document.getElementById("abrir-tutorial");
const fecharTutorial = document.getElementById("fechar-tutorial");
const anterior = document.getElementById("tutorial-anterior");
const proximo = document.getElementById("tutorial-proximo");
const contador = document.getElementById("tutorial-contador");
const passos = document.querySelectorAll(".tutorial-passo");
const indicadores = document.querySelectorAll(".passo-indicador");
const totalPassos = passos.length;
let passoAtual = 1;

function mostrarPasso(numero, focarTitulo = false) {
    passoAtual = Math.max(1, Math.min(totalPassos, numero));

    passos.forEach((passo) => {
        const ativo = passo.dataset.passo === String(passoAtual);
        passo.hidden = !ativo;
    });

    indicadores.forEach((indicador) => {
        const ativo = indicador.dataset.passo === String(passoAtual);
        indicador.classList.toggle("ativo", ativo);
        indicador.setAttribute("aria-selected", String(ativo));
        if (ativo) {
            indicador.setAttribute("aria-current", "step");
            indicador.tabIndex = 0;
        } else {
            indicador.removeAttribute("aria-current");
            indicador.tabIndex = -1;
        }
    });

    contador.textContent = passoAtual === totalPassos ? "Pronto" : `${passoAtual} de ${totalPassos}`;
    anterior.disabled = passoAtual === 1;
    proximo.textContent = passoAtual === totalPassos ? "Concluir" : "Próximo";

    if (focarTitulo) {
        document.querySelector(`.tutorial-passo[data-passo="${passoAtual}"] h3`).focus();
    }
}

abrirTutorial.addEventListener("click", () => {
    mostrarPasso(1);
    tutorial.showModal();
});

fecharTutorial.addEventListener("click", () => tutorial.close());

anterior.addEventListener("click", () => mostrarPasso(passoAtual - 1, true));

proximo.addEventListener("click", () => {
    if (passoAtual === totalPassos) {
        tutorial.close();
        return;
    }
    mostrarPasso(passoAtual + 1, true);
});

indicadores.forEach((indicador) => {
    indicador.addEventListener("click", () => mostrarPasso(Number(indicador.dataset.passo), true));
    indicador.addEventListener("keydown", (evento) => {
        let destino = passoAtual;

        if (evento.key === "ArrowRight" || evento.key === "ArrowDown") destino = passoAtual + 1;
        if (evento.key === "ArrowLeft" || evento.key === "ArrowUp") destino = passoAtual - 1;
        if (evento.key === "Home") destino = 1;
        if (evento.key === "End") destino = totalPassos;

        if (destino !== passoAtual) {
            evento.preventDefault();
            mostrarPasso(destino, true);
        }
    });
});

document.getElementById("tutorial-revisar").addEventListener("click", () => mostrarPasso(1, true));

document.getElementById("tutorial-webmail").addEventListener("click", () => {
    tutorial.close();
    window.open("https://outlook.com/grupofarias.com.br", "_blank", "noopener,noreferrer");
});

tutorial.addEventListener("click", (evento) => {
    if (evento.target === tutorial) {
        tutorial.close();
    }
});