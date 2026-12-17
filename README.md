# Nix — página de download

Página pública para baixar o instalador do Nix, feita para o GitHub Pages.
O código do Nix continua privado; aqui só fica a página e o instalador.

## Como publicar

1. Crie um repositório **público** no GitHub chamado `Nix-downloader`.
2. Suba estes arquivos para a raiz do repositório, mantendo as pastas:
   - `index.html`
   - `css/style.css`
   - `js/main.js`
   - `README.md` (este arquivo)
3. No repositório, vá em **Settings > Pages**.
4. Em **Build and deployment > Source**, escolha **Deploy from a branch**.
5. Selecione a branch **main** e a pasta **/ (root)** e clique em **Save**.
6. Aguarde alguns minutos. A página fica em:
   `https://camposeb.github.io/Nix-downloader/`

## Onde trocar o link do instalador

O link fica numa constante no topo de `js/main.js`:

```js
const URL_INSTALADOR = 'https://github.com/CamposEB/Nix-downloader/releases/download/v1.0.0-beta.2/Nix-Setup-1.0.0-beta.2.exe';
const VERSAO = '1.0.0-beta.2';
```

### Opção 1 — Release do GitHub (recomendada)

1. No repositório `Nix-downloader`, clique em **Releases > Create a new release**.
2. Crie uma tag, por exemplo `v1.0.0-beta.2`.
3. Anexe o instalador com o nome **`Nix.exe`** (renomeie o arquivo gerado
   em `dist\` para `Nix.exe` antes de anexar, se ele sair com outro nome).
4. Publique a release.

Com isso, o botão da página baixa sempre a release mais recente, sem
precisar editar a página a cada versão. Só atualize a constante `VERSAO`
em `js/main.js` quando quiser mostrar o número novo.

### Opção 2 — Google Drive

1. Suba o instalador no Drive e gere um link de compartilhamento público.
2. Cole esse link na constante `URL_INSTALADOR`, em `js/main.js`.

## Atualizando a versão exibida

Troque o valor de `VERSAO` no topo de `js/main.js` e, se o tamanho do
instalador mudar muito, ajuste o texto "aproximadamente 213 MB" no
`index.html`.
