# eos-generate-keys

Gerador de pares de chaves (pública e privada) para a rede EOS. Roda inteiramente no navegador: as chaves são geradas localmente, sem requisições de rede.

> **Atenção:** salve a chave privada assim que gerá-la, em mais de um local seguro. Ela não pode ser recuperada: sem ela, você perde o acesso aos seus tokens.

## Como usar

Baixe o repositório, abra `generate-key.html` no navegador e clique em **Generate EOS key**. Não é preciso instalar nada, e a página funciona sem internet.

## Como embutir em outra página

Hospede a pasta `plugin/` e carregue-a em um `iframe`:

```html
<iframe
  src="https://SEU_DOMINIO/plugin/index.html"
  sandbox="allow-scripts"
  title="Gerador de chaves EOS"
  width="100%"
  height="400"
></iframe>
```

O atributo `sandbox="allow-scripts"` impede que os scripts da página hospedeira leiam a chave privada dentro do `iframe`. Ele não protege contra uma página hospedeira comprometida, que pode trocar o `iframe` por outro. Só embuta o gerador em páginas de sua confiança.

Evite colar o HTML do plugin direto na página: nesse caso, qualquer script dela consegue ler a chave privada.

## Desenvolvimento

É preciso ter Node.js e npm.

```bash
npm ci
npm run build
```

| Comando | O que faz |
| --- | --- |
| `npm run build` | Executa os dois comandos abaixo |
| `npm run concatjs` | Junta e minifica os scripts de `src/js` em `plugin/index.js` |
| `npm run minifier` | Minifica `generate-key.html` em `plugin/index.html` |

Não edite os arquivos de `plugin/` à mão, pois o build os sobrescreve. Rode `npm run build` depois de alterar `src/js` ou `generate-key.html`; a página `generate-key.html` também usa o script gerado.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `generate-key.html` | Página do gerador |
| `src/js/index.js` | Geração, conferência e exibição das chaves |
| `src/js/lib.js` | Funções auxiliares |
| `src/js/ecc.js` | Biblioteca de criptografia (`eos_ecc`) |
| `scripts/` | Scripts de build |
| `plugin/` | Versão gerada, pronta para embutir |
