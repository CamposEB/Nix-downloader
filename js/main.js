// ============================================================
// TROQUE AQUI o link do instalador quando publicar uma versão nova.
// Opção recomendada: anexar o Nix.exe numa Release do repositório
// Nix-downloader e usar o endereço abaixo (sempre baixa a última).
// Alternativa: colar o link direto do Google Drive entre as aspas.
// ============================================================
const URL_INSTALADOR = 'https://github.com/CamposEB/Nix-downloader/releases/latest/download/Nix.exe';
const VERSAO = '1.0.0-beta.2';

document.querySelectorAll('#btnBaixar, [data-baixar]').forEach((botao) => {
  botao.href = URL_INSTALADOR;
});

document.querySelectorAll('[data-versao]').forEach((elemento) => {
  elemento.textContent = VERSAO;
});
