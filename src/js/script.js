const lista = document.getElementById("lista__itens");
const btnAdd = document.querySelector(".btn_add_item");
const inputNome = document.getElementById("inputNome");
const inputPreco = document.getElementById("inputPreco");
const inputCategoria = document.getElementById("inputCategoria");
const btnNovoItem = document.getElementById("btnNovoItem");
const btnLimparCardapio = document.getElementById("btnLimparCardapio");
const valorTotalSpan = document.getElementById("valor__total");
const btnConsultarCardapio = document.getElementById("btnConsultarCardapio");
const btnSobre = document.getElementById("btnSobre");
const modalSobre = document.getElementById("modalSobre");
const modalClose = document.querySelector(".modal__close");

// CONFIGURAÇÕES DO SISTEMA
const CONFIG = {
    nome: "Cardápio Digital",
    software: "Electron + HTML/CSS/JavaScript",
    versaoAtual: "1.0.0",
    dataCriacao: "17/12/2025",
    ultimaAtualizacao: "17/12/2025",
    versaoDisponivel: "1.0.0" // Simula verificação de versão
};

function getItens() {
    return JSON.parse(localStorage.getItem("cardapioItens") || "[]");
}

function setItens(itens) {
    localStorage.setItem("cardapioItens", JSON.stringify(itens));
}

function atualizarLista() {
    lista.innerHTML = "";
    const itens = getItens();
    let total = 0;
    
    itens.forEach((item, idx) => {
        total += parseFloat(item.preco);
        const li = document.createElement("li");
        const info = document.createElement("div");
        info.className = "item__info";
        info.innerHTML = `<strong>${item.nome}</strong><span>R$ ${parseFloat(item.preco).toFixed(2)} | ${item.categoria}</span>`;
        
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.className = "item__remove";
        btnRemover.onclick = () => {
            removerItem(idx);
        };
        
        li.appendChild(info);
        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
    
    valorTotalSpan.textContent = total.toFixed(2);
}

function adicionarItem() {
    const nome = inputNome.value.trim();
    const preco = inputPreco.value.trim();
    const categoria = inputCategoria.value.trim();
    
    if (!nome || !preco || !categoria) {
        alert("Preencha todos os campos!");
        return;
    }
    
    const itens = getItens();
    itens.push({ nome, preco, categoria });
    setItens(itens);
    atualizarLista();
    
    inputNome.value = "";
    inputPreco.value = "";
    inputCategoria.value = "";
}

function removerItem(idx) {
    if (confirm("Deseja remover este item permanentemente?")) {
        const itens = getItens();
        itens.splice(idx, 1);
        setItens(itens);
        atualizarLista();
        alert("Item removido com sucesso!");
    }
}

function limparCardapio() {
    if (confirm("Deseja limpar a visualização do cardápio? (Os itens não serão excluídos)")) {
        lista.innerHTML = "";
        valorTotalSpan.textContent = "0.00";
        alert("Visualização limpa! Use 'Listar itens' para ver o cardápio novamente.");
    }
}

function consultarCardapio() {
    const itens = getItens();
    
    if (itens.length === 0) {
        lista.innerHTML = "";
        valorTotalSpan.textContent = "0.00";
        alert("Nenhum item cadastrado no cardápio.");
        return;
    }
    
    atualizarLista();
    alert(`${itens.length} item(ns) encontrado(s) no cardápio.`);
}

function mostrarSobre() {
    const mensagem = `
📋 SOBRE O SISTEMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 Sistema: ${CONFIG.nome}
⚙️ Software: ${CONFIG.software}
🔖 Versão Atual: ${CONFIG.versaoAtual}
📅 Data de Criação: ${CONFIG.dataCriacao}
🔄 Última Atualização: ${CONFIG.ultimaAtualizacao}

${CONFIG.versaoAtual === CONFIG.versaoDisponivel 
    ? '✅ Você está usando a versão mais recente' 
    : `⚠️ Nova versão disponível: ${CONFIG.versaoDisponivel}`}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
    
    alert(mensagem);
}


function verificarNovaVersao() {
    const statusSpan = document.getElementById("statusVersao");
    
    // Simula verificação (em produção, você faria uma requisição a um servidor)
    setTimeout(() => {
        if (CONFIG.versaoAtual === CONFIG.versaoDisponivel) {
            statusSpan.textContent = "✅ Você está usando a versão mais recente";
            statusSpan.className = "status__badge status__atualizado";
        } else {
            statusSpan.textContent = `⚠️ Nova versão disponível: ${CONFIG.versaoDisponivel}`;
            statusSpan.className = "status__badge status__desatualizado";
        }
    }, 500);
}

function fecharModal() {
    modalSobre.style.display = "none";
}

// Event Listeners
btnAdd.onclick = adicionarItem;

if (btnNovoItem) {
    btnNovoItem.onclick = () => {
        inputNome.focus();
    };
}

btnLimparCardapio.onclick = limparCardapio;
btnConsultarCardapio.onclick = consultarCardapio;
btnSobre.onclick = mostrarSobre;

// Fecha modal ao clicar no X
modalClose.onclick = fecharModal;

// Fecha modal ao clicar fora dele
window.onclick = (event) => {
    if (event.target === modalSobre) {
        fecharModal();
    }
};

// Fecha modal com tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalSobre.style.display === 'flex') {
        fecharModal();
    }
});

inputCategoria.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        adicionarItem();
    }
});

document.addEventListener("DOMContentLoaded", atualizarLista);

// Listeners para comunicação com Electron
if (typeof require !== 'undefined') {
    try {
        const { ipcRenderer } = require('electron');
        
        ipcRenderer.on('focus-nome', () => {
            inputNome.focus();
        });
        
        ipcRenderer.on('executar-limpar-cardapio', () => {
            limparCardapio();
        });
        
        ipcRenderer.on('executar-sobre', () => {
            mostrarSobre();
        });
    } catch (err) {
        console.log('Rodando fora do Electron');
    }
}
