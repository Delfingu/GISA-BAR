# Material de estudo N3 - GISA BAR

## CSS
- **Flexbox**: layout em UMA direção. `.topo{display:flex;justify-content:space-between;align-items:center}` põe logo e menu lado a lado. Também usado em `.menu`, `.filtros`, `.rodape`.
- **Grid**: layout em linhas e colunas. `.lista-destaques{display:grid;grid-template-columns:repeat(3,1fr)}` faz 3 colunas iguais; `.itens` usa 2; `.fotos` usa `repeat(auto-fit,minmax(220px,1fr))` (colunas que se ajustam sozinhas).
- **Media queries**: `@media (max-width:860px){...}` aplica regras só abaixo daquela largura. No projeto: 860px (tablet: grids viram 1 coluna) e 640px (celular: aparece o botão Menu e `.itens` vira 1 coluna).
- **Responsividade**: meta viewport no HTML + larguras em `%`, `min()` e `fr` + `img{max-width:100%}` + media queries.
- **Classes e seletores**: `.botao` (classe, vários elementos), `#menu` (id, único), `a` (elemento), `.menu a:hover` (descendente + pseudo-classe), `.filtro.ativo` (duas classes no mesmo elemento).
- **Cores**: variáveis `--verde`, `--creme`... em `:root`, usadas com `var(--verde)`. Mudou a variável, mudou o site todo.
- **Fontes**: `font-family` com lista de reserva (Rockwell, depois Georgia, depois `serif`).
- **Margens e espaçamentos**: `margin` é por fora da caixa, `padding` por dentro; `gap` é o espaço entre itens de flex/grid; `box-sizing:border-box` faz a largura incluir padding e borda.

## JavaScript
- **Variáveis**: `const` (não muda: `const menu`) e `let` (muda: `let atual = 0`).
- **Funções**: bloco reutilizável. `function mostrar(indice){...}` troca o slide.
- **Eventos**: algo que acontece (click, submit). **addEventListener('click', função)** diz "quando clicar, execute isto".
- **DOM**: a página como árvore de objetos. `document.querySelector('.carrossel')` pega um elemento; `textContent` muda o texto.
- **classList**: `add`, `remove`, `toggle`. Ex.: `slides[atual].classList.add('ativo')`; o CSS `.slide.ativo{opacity:1}` faz o resto.
- **Carrossel**: slides empilhados com `opacity:0`; só o `.ativo` aparece. `mostrar()` remove `ativo` do atual, calcula o próximo com `(i + total) % total` e adiciona `ativo`. `setInterval` avança a cada 5s; os botões e bolinhas chamam `mostrar()` e reiniciam o timer.
- **Filtros**: cada item tem `data-cat`, cada botão `data-filtro`. No clique, `classList.toggle('oculto', !mostrar)` esconde quem não é da categoria.
- **Formulário**: `submit` + `preventDefault()`; regras por campo (tamanho, regex de e-mail); mostra erro em `[data-erro]`, marca `.invalido` e exibe mensagem em `#retorno`.

## 20 perguntas de defesa
1. **O que é Flexbox?** Layout em uma direção. Ex.: `.topo`.
2. **O que é Grid?** Layout em linhas e colunas. Ex.: `.lista-destaques`.
3. **Flex x Grid?** Flex alinha em um eixo; Grid controla os dois.
4. **O que é media query?** Regra condicionada à tela. Ex.: `@media (max-width:640px)`.
5. **Como o menu mobile aparece?** Em 640px `.menu-btn` vira `display:block` e `.menu` fica `display:none` até ter `.aberto`.
6. **Diferença entre classe e id?** Classe (`.botao`) repete; id (`#menu`) é único.
7. **Margin x padding?** Fora x dentro da caixa.
8. **Para que serve `:root` e `var()`?** Guardar a paleta e reutilizar.
9. **O que faz `box-sizing:border-box`?** Largura inclui padding e borda.
10. **O que é viewport?** Meta tag que ajusta a largura ao celular.
11. **O que é uma variável JS?** Espaço nomeado que guarda valor. `let atual = 0`.
12. **const x let?** const não é reatribuído; let é.
13. **O que é função?** Bloco reutilizável. `mostrar()`.
14. **O que é evento?** Ação do usuário ou do navegador. `click`, `submit`.
15. **Para que serve addEventListener?** Liga uma função a um evento de um elemento.
16. **O que é DOM?** Representação da página que o JS lê e altera.
17. **O que faz classList.toggle?** Adiciona a classe se não tem, remove se tem (ou força com 2º argumento).
18. **Como o carrossel avança sozinho?** `setInterval(..., 5000)`.
19. **Por que `preventDefault()` no formulário?** Evita recarregar a página para validar antes.
20. **Como o filtro sabe o que esconder?** Compara `item.dataset.cat` com `botao.dataset.filtro`.

## Checklist dos requisitos
- [x] 3 páginas além da Home (cardápio, sobre, contato)
- [x] Carrossel em JS na Home
- [x] Meta tags (charset, viewport, description, keywords, author, theme-color, Open Graph)
- [x] Responsivo (media queries 860px e 640px)
- [x] Favicon (`imagens/favicon.svg`)
- [ ] Publicação online (ver LEIAME.txt)
- [x] Só HTML, CSS e JS, sem bibliotecas

## Extra (tema visual)
- **Neon**: `text-shadow` com vários brilhos (`0 0 4px #fff, 0 0 12px var(--neon)...`) em `.placa h1`; `box-shadow` na borda da placa.
- **Nichos iluminados**: `.categoria` usa `box-shadow: inset 0 -12px 18px ...` para simular luz vinda de baixo, como numa prateleira de discos.
- **Piso xadrez**: `.azulejo` usa `conic-gradient` repetido com `background-size:26px`.
- **Cascata**: o bloco "Tema" fica no FIM do `style.css` e sobrescreve regras anteriores de mesma especificidade (a última vence).
- **Animação**: `@keyframes acende` faz o neon piscar uma vez ao carregar; `prefers-reduced-motion` desliga para quem prefere menos movimento.
- Paleta atual: bordô (--fundo), laranja avermelhado (--neon, botões), amarelo vintage (--ambar). Mudar as variáveis em :root muda o tema todo.
