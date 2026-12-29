# Lorena contra os Monstros do Outro Mundo

Jogo 2D que roda no navegador e pode ser instalado no celular (Android e iPhone).

- `index.html`: o jogo inteiro
- `manifest.webmanifest`: nome, ícone e tela cheia
- `sw.js`: modo sem internet
- `icones/`: ícones do app

## Testar no computador

```
python -m http.server 8791 --bind 127.0.0.1
```

Depois abra http://localhost:8791

## Publicar

São arquivos prontos, sem etapa de build. Basta apontar a hospedagem (com HTTPS) para a raiz deste repositório.
