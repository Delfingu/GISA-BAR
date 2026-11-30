# Auditoria de Layout e Design do Giza Bar

## 1. Resumo executivo

O projeto já tem uma identidade visual reconhecível: logotipo em estilo de letreiro, paleta bordô/vermelho/âmbar, textura escura e faixa quadriculada. A navegação e os componentes principais são consistentes entre as páginas, e a adaptação responsiva atual contempla smartphones, tablets e desktops.

Os maiores obstáculos à experiência não são falta de estrutura, mas a ausência de conteúdo real: as fotografias referenciadas não estão nas pastas, e endereço, horários, cardápio, preços, agenda e perfil social ainda aparecem como pendentes ou demonstrativos. Isso impede o site de transmitir o ambiente do estabelecimento e de apoiar efetivamente uma visita.

**Prioridades principais:**

1. Inserir fotografias autênticas e confirmar as informações do bar.
2. Tornar as ações de contato e visita realmente úteis; o formulário atual apenas simula o envio.
3. Simplificar alguns efeitos neon e reduzir a repetição de elementos decorativos.
4. Consolidar a cascata de estilos para preservar consistência em futuras mudanças.

## 2. Impressão geral do design atual

O site comunica um bar noturno com estética retrô/neon. A marca em SVG e as cores quentes combinam entre si, mas o conjunto enfatiza mais o letreiro luminoso do que aspectos que costumam diferenciar um bar carioca — ambiente, pessoas, comida, música e localização.

Na renderização local, os arquivos de fotografia e banners referenciados não foram encontrados. Como resultado, o carrossel aparece como uma grande área de cor sólida e as galerias exibem espaços reservados. Portanto, a composição visual com fotos reais e seus cortes não pôde ser avaliada.

A estrutura das páginas é coerente, mas vários textos e dados ainda estão explicitamente marcados como “a confirmar”. No estado atual, a aparência é de protótipo, não de site pronto para orientar uma visita.

## 3. Análise da identidade visual

### O que funciona

- O logotipo [logo.svg](./imagens/logo.svg) é distintivo e combina com o conceito de letreiro.
- Bordô, vermelho, âmbar e creme formam uma paleta quente e coerente com a identidade já adotada.
- A faixa quadriculada remete a um elemento gráfico de boteco e pode funcionar como detalhe de marca.
- O mesmo cabeçalho, navegação e rodapé são usados nas páginas, o que dá continuidade à experiência.

### O que merece revisão

- O brilho neon é aplicado em vários pontos ao mesmo tempo — títulos, placa, cabeçalho, bordas e botões. Sem fotografias para equilibrar a composição, esses efeitos competem pela atenção. Recomenda-se mantê-los no logotipo e em poucos destaques, preservando a paleta e o estilo.
- A tipografia cursiva depende de fontes do sistema (`Segoe Script`, `Brush Script MT`, `Snell Roundhand`) em [style.css](./css/style.css). Como elas não são fornecidas pelo projeto, a aparência pode variar entre dispositivos. Convém testar o resultado em sistemas diferentes ou escolher uma família de exibição mais previsível; manter o logotipo como elemento próprio da marca.
- A folha de estilos ainda contém variáveis e regras da paleta inicial verde/creme/madeira, seguidas por várias sobrescritas do tema bordô/neon. Essa cascata torna difícil saber quais escolhas visuais são finais e aumenta o risco de inconsistência.
- A faixa quadriculada aparece antes e depois do conteúdo em todas as páginas. É coerente com a identidade, mas a repetição pode fragmentar páginas curtas; vale comparar com o uso em apenas um ponto por página.

## 4. Análise do layout e da composição

- **Home:** a sequência carrossel → cardápio → apresentação → fotos → agenda → Instagram → contato é compreensível e dá destaque inicial ao cardápio. Porém, a localização e os horários — informações decisivas para um estabelecimento físico — não aparecem de forma clara no início. Recomenda-se apresentar um resumo de visita próximo ao destaque principal, com dados confirmados e acesso à página Contato.
- **Contato duplicado:** a Home inclui formulário e bloco de mapa, enquanto [contato.html](./contato.html) tem outra seção de contato com formulário completo. Isso alonga a Home e repete a mesma tarefa. Uma alternativa é manter na Home um bloco compacto de endereço/horário e chamadas para ação, deixando o formulário completo na página Contato.
- **Cardápio:** a grade de duas colunas no desktop e uma no celular é simples de percorrer. A estrutura pode ser mantida, mas itens, descrições, disponibilidade e preços precisam ser reais para que a página cumpra sua função.
- **Sobre:** organiza a narrativa em história, proposta, ambiente e experiência, mas os campos pendentes interrompem o fluxo. Fotos reais do espaço junto às seções ajudariam a conectar texto e lugar.
- **Fotos:** a grade quadrada é consistente, mas, sem imagens, os espaços reservados não contam uma história nem ajudam a avaliar proporção, ritmo ou enquadramento.
- **Agenda:** o conteúdo demonstrativo contém somente três entradas sem datas ou atrações. Quando a programação real não estiver disponível, é preferível uma mensagem clara de que será atualizada, em vez de linhas que parecem eventos incompletos.
- **Rodapé:** repete os mesmos dados pendentes em todas as páginas. Quando preenchido, deve priorizar endereço, horário e formas de contato, sem transformar o rodapé em outra lista de placeholders.

## 5. Análise de UX/UI

- A navegação principal tem nomes diretos e destaca a página atual. No celular e tablet, o menu usa um botão identificável e links com áreas de toque adequadas.
- O carrossel apresenta três chamadas de ação, mas avança automaticamente a cada cinco segundos e não tem controle de pausa. Isso pode interromper a leitura. Recomenda-se incluir pausa ou desativar a rotação automática, especialmente para usuários que preferem movimento reduzido.
- A ação “Enviar mensagem” do formulário [contato.html](./contato.html) não envia dados a um servidor. O próprio [script.js](./js/script.js) informa que a confirmação é uma simulação, mas o usuário só descobre isso depois de preencher e enviar. Antes de publicar, conecte o formulário a um destino real ou substitua a ação por um canal que funcione, como telefone ou WhatsApp confirmado.
- Os cinco links da seção Instagram na Home usam `href="#"`, o texto genérico “post” e um perfil ainda não confirmado. Hoje não levam o visitante a conteúdo real. Devem ser substituídos por links e publicações oficiais ou removidos até que os dados estejam disponíveis.
- O cardápio tem filtros funcionais, mas os valores são “a confirmar”; isso reduz a utilidade da principal informação comercial da página.
- O título do documento em [index.html](./index.html) é “Contato | GISA BAR”, embora o conteúdo seja a Home. Corrigi-lo é um ajuste pequeno, mas melhora a identificação da página na aba e em compartilhamentos.

## 6. Análise das imagens e elementos gráficos

As pastas `imagens/banners/` e `imagens/fotografias/` estão vazias. O código referencia **21 caminhos JPG**:

- Banners: `banner1.jpg`, `banner2.jpg` e `banner3.jpg`.
- Mosaico da Home: `mosaico1.jpg` até `mosaico8.jpg`.
- Página Fotos: `galeria1.jpg` até `galeria8.jpg`.
- Página Sobre: `sobre1.jpg` e `sobre2.jpg`.

O logotipo e o favicon em SVG existem, mas as fotografias não. Na ausência dos JPGs, o JavaScript remove algumas imagens quebradas e o CSS mostra os espaços reservados; no carrossel, as cores de fallback permanecem visíveis. Assim, não é possível avaliar a qualidade das fotos, a composição dos banners ou se o recorte `cover` favorece os assuntos.

**Recomendação para os arquivos quando forem fornecidos:**

- Usar fotos próprias do bar nos banners, com assuntos distintos — por exemplo, ambiente, comida/bebida e movimento do local. Compor os banners prevendo espaço para o texto sobreposto e testar o corte em celulares.
- Na galeria, priorizar imagens variadas e representativas, não oito enquadramentos quase iguais. Como os mosaicos são quadrados, selecionar fotos que tolerem esse recorte sem cortar rostos, pratos ou elementos importantes.
- Na página Sobre, usar imagens identificáveis da fachada e do interior, correspondentes aos textos alternativos atuais.
- Substituir “foto 1 do bar” por descrições específicas das imagens reais, para que as legendas e os textos alternativos informem algo útil.

O [LEIAME.txt](./LEIAME.txt) menciona `ambiente1-3.jpg`, mas esses nomes não são referenciados pelas páginas atuais. Atualizar essa instrução evitaria que as fotos fossem salvas com nomes que o site não carrega. Os nomes `banner*`, `mosaico*`, `galeria*` e `sobre*` acima são os que correspondem ao código atual.

## 7. Análise de responsividade

O CSS atual adapta navegação, colunas e grades por breakpoint: menu recolhível até 1024px; mosaicos e categorias em duas colunas no celular e três no tablet; formulário em coluna única nas telas menores; cardápio em uma coluna no celular. A composição não depende apenas de reduzir proporcionalmente a versão desktop.

Foram verificadas as seis páginas HTML nas sete resoluções solicitadas (42 combinações); não foi detectada rolagem horizontal. Também foram testadas a abertura do menu e o fechamento com Escape. Visualmente, a Home foi conferida em smartphone e desktop.

Limitações e pontos de atenção:

- A validação de composição das fotografias fica pendente até que os arquivos reais sejam adicionados.
- No smartphone, o carrossel ocupa uma parte considerável da altura da tela. A placa e os controles couberam na resolução testada, mas vale reavaliar o equilíbrio quando os banners reais forem usados.
- O tablet usa menu recolhível até 1024px. É uma escolha coerente com seis links no cabeçalho, mas deve ser confirmada com o conteúdo final e com o logotipo em telas horizontais.
- A confirmação de ausência de overflow não substitui uma revisão visual de cada página com fotos, textos e dados reais.

## 8. Problemas identificados

| Página ou componente | Problema identificado | Impacto | Recomendação | Prioridade |
|---|---|---|---|---|
| Home — carrossel e mosaico; [index.html](./index.html), [style.css](./css/style.css) | Os JPGs referenciados estão ausentes; o destaque vira uma área de cor sólida e a galeria fica com placeholders. | Muito alto: o site não mostra o ambiente nem os produtos do bar. | Fornecer fotos próprias, compor os banners para o texto sobreposto e revisar os cortes em mobile. | Alta |
| Home, Cardápio, Sobre, Agenda e Contato | Há textos, preços, datas, endereço, telefone e perfis marcados como pendentes ou demonstrativos. | Muito alto: o visitante não consegue confirmar o que o bar oferece nem planejar uma visita. | Substituir os placeholders por dados aprovados pelo estabelecimento antes da publicação. | Alta |
| Contato — formulário; [script.js](./js/script.js) | A confirmação de envio é apenas uma simulação, sem entrega da mensagem. | Alto: o usuário pode acreditar que entrou em contato quando nada foi enviado. | Integrar um destino real ou direcionar para um canal de contato funcional e deixar a ação explícita. | Alta |
| Home — Instagram | Os cards repetem “post” e apontam para `#`; o perfil está pendente. | Alto: chamadas visuais não levam a conteúdo ou perfil. | Usar conteúdo/link oficial ou ocultar a seção até a confirmação. | Alta |
| Home e Contato | O formulário e a área de mapa/contato aparecem nas duas páginas; dados importantes também ficam no rodapé. | Médio: repetição aumenta o comprimento da Home sem acrescentar informação. | Deixar na Home um resumo de visita e CTA; concentrar o formulário completo em Contato. | Média |
| Agenda; [agenda.html](./agenda.html) | Três linhas contêm apenas `[DATA]` e atrações a confirmar. | Médio: parece haver eventos incompletos, em vez de uma agenda útil. | Publicar eventos confirmados ou mostrar uma mensagem objetiva de programação em atualização. | Média |
| Carrossel; [script.js](./js/script.js) | Rotação automática sem pausa; a preferência por movimento reduzido não desativa o temporizador. | Médio: pode dificultar a leitura e o controle do conteúdo. | Oferecer pausa ou não avançar automaticamente, respeitando a preferência de movimento reduzido. | Média |
| Estilos compartilhados; [style.css](./css/style.css) | Regras e tokens de temas anteriores são sobrescritos por declarações posteriores. | Médio: dificulta manutenção e pode causar inconsistência visual ao alterar componentes. | Consolidar tokens, regras finais e media queries após aprovar a direção visual. | Média |
| Logo e tipografia de destaque; [logo.svg](./imagens/logo.svg), [style.css](./css/style.css) | A fonte cursiva dos títulos depende de fontes locais não incluídas no projeto; o resultado pode variar entre sistemas. | Baixo a médio: pode haver diferença de personalidade e hierarquia entre dispositivos. | Manter o logo e testar uma fonte de exibição previsível com fallbacks controlados. | Baixa |
| Home — metadados; [index.html](./index.html) | O título da aba identifica a Home como “Contato”. | Baixo: a página fica identificada incorretamente fora do conteúdo visual. | Usar título e descrição próprios da página inicial. | Baixa |
| Instruções de imagens; [LEIAME.txt](./LEIAME.txt) | O texto cita nomes de fotos que não são os usados pelas páginas. | Médio: quem incluir os arquivos pode salvá-los com nomes não reconhecidos. | Atualizar as instruções para refletir os caminhos referenciados pelo código. | Média |

## 9. Recomendações de substituição

1. **Banners de cor sólida por fotografias próprias:** preencher `banner1-3.jpg` com imagens reais do espaço, comida ou bebidas. Evitar stock genérico; o objetivo é mostrar o estabelecimento que o visitante encontrará. Manter a placa de texto, mas compor as fotos com áreas de respiro para ela.
2. **Placeholders do mosaico por uma seleção editorial:** usar fotos diferentes e legendas específicas. Se as mesmas imagens forem usadas na Home e na página Fotos, manter coerência e evitar duplicação visual sem necessidade.
3. **Cards “post” por links sociais reais:** usar miniaturas de publicações próprias e apontar ao perfil confirmado; se isso ainda não for possível, remover o bloco temporariamente em vez de deixar links sem destino.
4. **Formulário repetido na Home por um resumo de visita:** reservar endereço, horário e ações diretas na Home; deixar o formulário integral em Contato. Só inserir mapa, telefone e links depois de confirmar os dados.
5. **Efeitos neon extensivos por acentos controlados:** preservar o logo e a paleta, reduzindo brilho em títulos, bordas e elementos secundários. Isso mantém o caráter noturno sem competir com fotos e chamadas principais.

## 10. Melhorias recomendadas por prioridade

### Prioridade alta

- Fornecer fotografias reais do bar e preencher os dados oficiais de endereço, horário, contato, cardápio e preços.
- Resolver o destino do formulário: envio funcional ou canal alternativo claramente indicado.
- Substituir os links de Instagram sem destino por links oficiais ou remover a seção até que estejam disponíveis.
- Dar destaque a como chegar e quando visitar, sem depender de o usuário percorrer todas as páginas.

### Prioridade média

- Reduzir a repetição do formulário e do conteúdo de contato na Home.
- Revisar a agenda para que os estados sem programação sejam claros e intencionais.
- Oferecer controle da rotação do carrossel e respeitar movimento reduzido.
- Consolidar a cascata e as variáveis de [style.css](./css/style.css), mantendo uma única definição de cada componente e breakpoint.
- Atualizar [LEIAME.txt](./LEIAME.txt) para corresponder aos nomes de imagens realmente utilizados.

### Prioridade baixa

- Corrigir título e descrição da Home.
- Confirmar se a fonte cursiva deve aparecer em todos os títulos ou ficar restrita ao logotipo e a poucos destaques.
- Rever a quantidade e a posição das faixas quadriculadas após inserir as fotografias.
- Escrever textos alternativos e legendas específicos quando as imagens reais forem escolhidas.

## 11. Proposta de direção visual para o Giza Bar

Manter a base existente — logotipo, bordô, vermelho, âmbar e creme — e orientar o site para um **boteco carioca de bairro com personalidade noturna**. O letreiro neon pode continuar como assinatura, mas deve funcionar como acento, não como efeito aplicado a cada bloco.

Dar protagonismo a fotografias autênticas, com iluminação quente e cenas reconhecíveis do próprio bar: fachada, balcão, mesas, pratos e bebidas. Usar o quadriculado como detalhe de navegação visual, com menos repetição. Preservar a leitura simples dos textos e CTAs; usar o mesmo sistema de cores, espaçamentos e títulos em todas as páginas.

No mobile e tablet, manter as grades mais compactas e apresentar primeiro o que ajuda a decidir uma visita: proposta do bar, cardápio, localização, horário e contato. Isso estende a identidade já existente sem transformar o projeto em uma marca genérica ou em um redesign desconectado.

## 12. Conclusão

O projeto tem uma base visual consistente e responsividade funcional, mas sua apresentação ainda depende de conteúdo que não foi fornecido. As imagens ausentes e os dados demonstrativos são os problemas mais importantes porque impedem avaliar a identidade do estabelecimento e cumprir a principal tarefa do site: ajudar alguém a conhecê-lo e visitá-lo.

Esta auditoria não alterou arquivos de código. A avaliação de composição e corte das fotografias permanece limitada até que os JPGs próprios sejam adicionados; após isso, vale revisar os banners, mosaicos e páginas em desktop, tablet e celular.
