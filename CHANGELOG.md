# Changelog — Faunópolis

Formato: versão · data · resumo. Detalhes em cada `NOVIDADES_v*.md` e no `docs/MANUAL_DO_JOGO.html`.

## [2.9.0] — 2026-12-22
### Adicionado
- Pátio de concreto com vagas na área antes da entrada (2D, 3D e minimapa). O lote comprado ali é entregue limpo e plano.
- Ctrl+S salva; volume e silenciar são lembrados; item “Manual de instalação” no menu do app do Windows.
### Alterado
- 3D mais leve: cenário externo simplificado, terreno detalhado só nas bordas de bioma, cercas, meio-fio e pessoas com menos polígonos, e recálculo só da região alterada.
- Qualidade automática começa em Média nos computadores com vídeo integrado.
- Desfazer (Ctrl+Z) reverte só a ação, sem apagar a receita e os nascimentos posteriores.
- App do Windows em instância única e `.bak` com um ponto mais antigo.
### Corrigido
- Nenhum visitante no primeiro dia quando o zoológico ficava pronto depois das 8h.
- Superlotação do recinto de destino ao liberar uma área.
- Ferramenta de terreno alagando recintos de animais que precisam de terra firme.
- Filhote sem recinto quando a mãe estava em quarentena.
- Câmera andando sozinha ao trocar de janela, jogo que voltava pausado e trava ao abrir salvamento danificado.

## [2.8.0] — 2026-12-19
### Adicionado
- Enriquecimento sazonal por recinto (janeiro, abril, julho e outubro), com bônus de bem-estar e penalidade por rotina monótona.
- Destaque **⭐ Recomendado** nas abas de construção quando o painel de um recinto está aberto. Itens incompatíveis ficam atenuados.
- Portão “Apenas funcionários”: só a equipe passa, os visitantes ficam de fora. Sprite 2D e modelo 3D próprios.
- Rotação das cercas: tecla R, botão 🔄 Girar na dica da ferramenta e botão 🔄 Girar peça no painel do objeto.
- Lotes antes da entrada podem ser comprados, só para estacionamento, árvores, plantas, decoração externa e paisagismo.
### Alterado
- A aba de decoração foi dividida em categorias (Animais · Estrutura do recinto / Visitantes · …).
- Os itens de enriquecimento passaram para a aba 🧸 Brinquedos e enriquecimento.
- O visitante escolhe o ponto de observação mais perto de um animal sorteado, e não mais a primeira borda visível do recinto.
### Corrigido
- 3D: as barras das cercas dos recintos e o meio-fio não eram adicionados à cena (linha dentro de comentário na 2.7).
- Cercas decorativas com direção aleatória no 3D e sempre horizontais no 2D: agora se ligam às vizinhas (N/S/L/O).
- Visitantes amontoados perto da entrada quando havia recintos grandes nas áreas compradas (modo carreira).
- Saves: a devolução automática de lotes depois da entrada só roda uma vez, em saves anteriores à 2.8.

## [2.7.0] — 2026-12-12
- 3D mais leve, preço fixo dos lotes, finanças com lojinhas e restaurantes, 33 itens de decoração e visitantes por todo o zoo. Veja `NOVIDADES_v2.7.md`.

## [2.6.0] e anteriores
- Veja `NOVIDADES_v2.6.md`, `NOVIDADES_v2.5.md`, `NOVIDADES_v2.4.md`, `NOVIDADES_v2.3.md`, `NOVIDADES_v7.2.md`, `NOVIDADES_v7.1.md` e `NOVIDADES_v2.0.md`.
