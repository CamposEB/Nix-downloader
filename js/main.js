// ============================================================
// TROQUE AQUI o link do instalador quando publicar uma versão nova.
// Opção recomendada: anexar o instalador numa Release do repositório
// Nix-downloader e usar o endereço direto do asset abaixo.
// Alternativa: colar o link direto do Google Drive entre as aspas.
// ============================================================
const URL_INSTALADOR = 'https://github.com/CamposEB/Nix-downloader/releases/download/v1.0.0-beta.2/Nix-Setup-1.0.0-beta.2.exe';
const VERSAO = '1.0.0-beta.2';

document.querySelectorAll('#btnBaixar, [data-baixar]').forEach((botao) => {
  botao.href = URL_INSTALADOR;
});

document.querySelectorAll('[data-versao]').forEach((elemento) => {
  elemento.textContent = VERSAO;
});
