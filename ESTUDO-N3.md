# Material de estudo N3 - GISA BAR

## CSS
- **Flexbox**: layout em UMA direção. `.topo{display:flex;justify-content:space-between;align-items:center}` põe logo e menu lado a lado. Também usado em `.menu`, `.filtros`, `.rodape`.
- **Grid**: layout em linhas e colunas. `.lista-destaques{display:grid;grid-template-columns:repeat(3,1fr)}` faz 3 colunas iguais; `.itens` usa 2; `.fotos` usa `repeat(auto-fit,minmax(220px,1fr))` (colunas que se ajustam sozinhas).
- **Media queries**: regras condicionadas à largura da tela. No projeto: até 1024px aparece o menu recolhível; até 860px algumas grades empilham; até 767px as grades, o carrossel e o rodapé recebem ajustes para celular.
- **Responsividade**: meta viewport no HTML + larguras em `%`, `min()` e `fr` + `img{max-width:100%}` + media queries.
- **Classes e seletores**: `.botao` (classe, vários elementos), `#menu` (id, único), `a` (elemento), `.menu a:hover` (descendente + pseudo-classe), `.filtro.ativo` (duas classes no mesmo elemento).
- **Cores**: variáveis como `--fundo`, `--painel`, `--escuro`, `--ambar`, `--neon` e `--creme` em `:root`, reutilizadas com `var()`.
- **Fontes**: títulos e textos usam uma pilha serifada previsível; o logotipo SVG mantém seu lettering próprio.
- **Margens e espaçamentos**: `margin` é por fora da caixa, `padding` por dentro; `gap` é o espaço entre itens de flex/grid; `box-sizing:border-box` faz a largura incluir padding e borda.

## JavaScript
- **Variáveis**: `const` (não muda: `const menu`) e `let` (muda: `let atual = 0`).
- **Funções**: bloco reutilizável. `function mostrar(indice){...}` troca o slide.
- **Eventos**: algo que acontece (click, submit). **addEventListener('click', função)** diz "quando clicar, execute isto".
- **DOM**: a página como árvore de objetos. `document.querySelector('.carrossel')` pega um elemento; `textContent` muda o texto.
- **classList**: `add`, `remove`, `toggle`. Ex.: `slides[atual].classList.add('ativo')`; o CSS `.slide.ativo{opacity:1}` faz o resto.
- **Carrossel**: slides empilhados com `opacity:0`; só o `.ativo` aparece. `mostrar()` remove `ativo` do atual, calcula o próximo com `(i + total) % total` e adiciona `ativo`. `setInterval` avança a cada 5s quando não está pausado; controles manuais continuam disponíveis. A preferência por movimento reduzido inicia o carrossel pausado.
- **Filtros**: cada item tem `data-cat`, cada botão `data-filtro`. No clique, `classList.toggle('oculto', !mostrar)` esconde quem não é da categoria.
- **Formulário**: `submit` + `preventDefault()`; regras por campo (tamanho, regex de e-mail); mostra erro em `[data-erro]`, marca `.invalido` e exibe mensagem em `#retorno`.

## 20 perguntas de defesa
1. **O que é Flexbox?** Layout em uma direção. Ex.: `.topo`.
2. **O que é Grid?** Layout em linhas e colunas. Ex.: `.lista-destaques`.
3. **Flex x Grid?** Flex alinha em um eixo; Grid controla os dois.
4. **O que é media query?** Regra condicionada à tela. Ex.: `@media (max-width:767px)`.
5. **Como o menu mobile aparece?** Até 1024px `.menu-btn` fica visível e `.menu` abre com a classe `.aberto`.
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
18. **Como o carrossel avança sozinho?** `setInterval(..., 5000)` quando a reprodução automática está ativa; o botão Pausar/Reproduzir controla o timer.
19. **Por que `preventDefault()` no formulário?** Evita recarregar a página para validar antes.
20. **Como o filtro sabe o que esconder?** Compara `item.dataset.cat` com `botao.dataset.filtro`.

## Checklist dos requisitos
- [x] 3 páginas além da Home (cardápio, sobre, contato)
- [x] Carrossel em JS na Home
- [x] Meta tags (charset, viewport, description, keywords, author, theme-color, Open Graph)
- [x] Responsivo (media queries para menu, tablet e celular)
- [x] Favicon (`imagens/favicon.svg`)
- [ ] Publicação online (ver LEIAME.txt)
- [x] Só HTML, CSS e JS, sem bibliotecas

## Extra (tema visual)
- **Neon**: usado como brilho sutil em títulos e na placa do carrossel, mantendo o logotipo como o letreiro principal.
- **Nichos iluminados**: `.categoria` usa sombra interna discreta e borda âmbar.
- **Piso xadrez**: `.azulejo` usa `conic-gradient` repetido com quadrados de 24px.
- **Organização dos estilos**: tokens e regras dos componentes estão agrupados, evitando sobrescritas de temas anteriores.
- **Movimento**: a placa tem uma entrada suave; o carrossel pode ser pausado e inicia pausado para quem prefere movimento reduzido.
- Paleta atual: bordô (`--fundo`), painel vinho (`--painel`), laranja-avermelhado (`--neon` e botões), âmbar (`--ambar`) e creme (`--creme`).
