# Magaia Car Sale — template de site

Template estático responsivo da Magaia Car Sale, com identidade automóvel própria e cerca de 30% de inspiração na organização comercial da referência Pullo.

## Páginas incluídas

- `index.html` — página inicial.
- `viaturas.html` — catálogo completo, pesquisa e filtros.
- `ligeiros.html` — catálogo de ligeiros.
- `pesados.html` — catálogo de pesados.
- `publicos.html` — catálogo de transporte público.
- `pagamentos.html` — opções de pagamento informativas.
- `contactos.html` — endereço, telefone, WhatsApp e referências sociais.

Todas as páginas usam o mesmo cabeçalho, navegação de categorias e rodapé. O manifesto `public/manus-routes.json` lista as rotas do site.

## Executar localmente

Para ver o site rapidamente, descompacte o ZIP e abra `index.html` num navegador. Os estilos, scripts, fotografias e ligações entre páginas usam caminhos locais relativos.

Para testar o servidor local, requer Node.js 18 ou superior. Abra um terminal nesta pasta e execute:

```bash
node server.cjs
```

Abra `http://localhost:3000` no navegador. Para alterar a porta, defina a variável `PORT` antes de iniciar o servidor.

## Personalizar

Os veículos, preços demonstrativos, especificações e comportamento dos filtros estão em `app.js`. O texto e os contactos estão nas páginas HTML correspondentes. O visual e os ajustes para telemóveis estão em `styles.css`. As imagens e o logótipo ficam em `public/images/` e são incluídos na cópia autónoma do ZIP.

Os preços e veículos são demonstrativos e devem ser substituídos por dados confirmados antes da publicação. Dinheiro, cartão, mKesh, M-Pesa e e-Mola são opções informativas: o site não recolhe dados financeiros nem processa pagamentos. Confirme os perfis sociais oficiais antes de alterar os links.
