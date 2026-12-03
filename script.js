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
        empresa: "Escritório Goânia",
        endereco: "R. Terezina, 380 - Alto da Glória, Goiânia/GO, CEP 74815-715",
        telefone: "+55 62 3121-0595"
    }
};


function gerarAssinatura() {
    const nome = document.getElementById("nome").value;
    const cargo = document.getElementById("cargo").value;
    const departamento = document.getElementById("departamento").value;
    const emailUsuario = document.getElementById("emailUsuario").value;
    const unidade = document.getElementById("unidade").value;
    const ramal = document.getElementById("ramal").value;
    const mostrarTelefone = document.getElementById("mostrarTelefone").checked;

    if (!emailUsuario || !unidade || !nome || !cargo || !departamento) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    const email = emailUsuario + "@grupofarias.com.br";
    const dados = unidades[unidade];

    const telefoneHTML = mostrarTelefone
        ? `📞 ${dados.telefone}${ramal ? " | Ramal " + ramal : ""}<br>`
        : "";

    document.getElementById("assinatura").innerHTML = `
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

    document.getElementById("preview-section").style.display = "block";
    document.getElementById("mensagem").innerText = "";
    
    window.scrollTo({
        top: document.getElementById("preview-section").offsetTop,
        behavior: 'smooth'
    });
}


function copiarAssinatura() {
    const signatureArea = document.getElementById("assinatura");

    if (!signatureArea.innerHTML.trim()) {
        alert("Gere a assinatura primeiro.");
        return;
    }

    const range = document.createRange();
    range.selectNode(signatureArea);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);

    document.execCommand("copy");
    window.getSelection().removeAllRanges();

    document.getElementById("mensagem").innerText = "Assinatura copiada! Agora é só colar no seu e-mail ✅";
}

const tutorial = document.getElementById("tutorial-assinatura");
const abrirTutorial = document.getElementById("abrir-tutorial");
const fecharTutorial = document.getElementById("fechar-tutorial");
const anterior = document.getElementById("tutorial-anterior");
const proximo = document.getElementById("tutorial-proximo");
const contador = document.getElementById("tutorial-contador");
let passoAtual = 1;

function mostrarPasso(numero) {
    const totalPassos = document.querySelectorAll(".tutorial-passo").length;
    passoAtual = Math.max(1, Math.min(totalPassos, numero));

    document.querySelectorAll(".tutorial-passo").forEach((passo) => {
        passo.classList.toggle("ativo", passo.dataset.passo === String(passoAtual));
    });

    document.querySelectorAll(".passo-indicador").forEach((indicador) => {
        indicador.classList.toggle("ativo", indicador.dataset.passo === String(passoAtual));
    });

    contador.textContent = passoAtual === totalPassos ? "Pronto" : `${passoAtual} de ${totalPassos}`;
    anterior.disabled = passoAtual === 1;
    anterior.style.opacity = passoAtual === 1 ? "0.5" : "1";
    proximo.textContent = passoAtual === totalPassos ? "Concluir" : "Próximo";
}

abrirTutorial.addEventListener("click", () => {
    mostrarPasso(1);
    tutorial.showModal();
});

fecharTutorial.addEventListener("click", () => tutorial.close());

anterior.addEventListener("click", () => mostrarPasso(passoAtual - 1));

proximo.addEventListener("click", () => {
    const totalPassos = document.querySelectorAll(".tutorial-passo").length;
    if (passoAtual === totalPassos) {
        tutorial.close();
        return;
    }
    mostrarPasso(passoAtual + 1);
});

document.querySelectorAll(".passo-indicador").forEach((indicador) => {
    indicador.addEventListener("click", () => mostrarPasso(Number(indicador.dataset.passo)));
});

tutorial.addEventListener("click", (evento) => {
    if (evento.target === tutorial) {
        tutorial.close();
    }
});