let vida = 100;
let ouro = 0;
let fase = 1;

const vidaEl = document.getElementById("vida");
const ouroEl = document.getElementById("ouro");
const faseEl = document.getElementById("fase");
const logEl = document.getElementById("log");
const mensagemEl = document.getElementById("mensagem");

const somVitoria = document.getElementById("somVitoria");
const somDano = document.getElementById("somDano");

function atualizarHUD() {
  vidaEl.textContent = vida;
  ouroEl.textContent = ouro;
  faseEl.textContent = fase;
}

function logar(texto, classe = "") {
  const linha = document.createElement("p");
  linha.className = classe;
  linha.textContent = texto;
  logEl.appendChild(linha);
  logEl.scrollTop = logEl.scrollHeight;
}

// Função de rolagem de dado (1 a 100)
function rolarDado() {
  return Math.floor(Math.random() * 100) + 1;
}

// --- Ações do jogo ---
function lutar() {
  const chance = rolarDado();
  logar(`Você enfrenta um inimigo... (Dado: ${chance})`);
  if (chance <= 60) {
    ouro += 10;
    somVitoria.play();
    logar("⚔️ Vitória! Você derrotou o inimigo e ganhou 10 de ouro!", "sucesso");
  } else {
    vida -= 20;
    somDano.play();
    logar("💀 Você foi ferido na batalha e perdeu 20 de vida!", "dano");
  }
  proximaFase();
}

function fugir() {
  const chance = rolarDado();
  logar(`Você tenta fugir... (Dado: ${chance})`);
  if (chance <= 80) {
    logar("🏃 Você escapou com sucesso!", "sucesso");
  } else {
    vida -= 10;
    somDano.play();
    logar("❌ Você tropeçou e se machucou fugindo! -10 de vida.", "dano");
  }
  proximaFase();
}

function abrirBau() {
  const chance = rolarDado();
  logar(`Você tenta abrir um baú misterioso... (Dado: ${chance})`);
  if (chance <= 40) {
    const premio = Math.floor(Math.random() * 50) + 10;
    ouro += premio;
    somVitoria.play();
    logar(`🪙 Você encontrou ${premio} de ouro!`, "sucesso");
  } else {
    vida -= 15;
    somDano.play();
    logar("☠️ O baú estava envenenado! -15 de vida.", "dano");
  }
  proximaFase();
}

function descansar() {
  const chance = rolarDado();
  logar(`Você tenta descansar... (Dado: ${chance})`);
  if (chance <= 70) {
    vida += 15;
    logar("🛏️ Você descansou bem e recuperou 15 de vida!", "sucesso");
  } else {
    logar("😴 Você não conseguiu dormir. Nenhuma recuperação.", "dano");
  }
  proximaFase();
}

function proximaFase() {
  atualizarHUD();
  fase++;
  if (vida <= 0) {
    mensagemEl.textContent = "💀 Você morreu na masmorra!";
    desativarBotoes();
  } else if (fase > 10) {
    mensagemEl.textContent = "🎉 Você conquistou a masmorra e saiu vitorioso!";
    desativarBotoes();
    somVitoria.play();
  } else {
    mensagemEl.textContent = `Fase ${fase}: Escolha sua próxima ação.`;
  }
}

function desativarBotoes() {
  document.querySelectorAll("button").forEach(btn => btn.disabled = true);
}

// Eventos dos botões
document.getElementById("lutar").onclick = lutar;
document.getElementById("fugir").onclick = fugir;
document.getElementById("bau").onclick = abrirBau;
document.getElementById("descansar").onclick = descansar;

// Inicializa o jogo
atualizarHUD();
logar("🏰 O aventureiro adentra a masmorra sombria...");
