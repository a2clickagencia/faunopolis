# Faunópolis 2.8.0: novidades (19/12/2026)

Esta versão atende ao pedido de atualização de 19/12/2026. Saves das versões anteriores continuam funcionando.

## ⛲ Decoração separada por categorias
- A aba agora se chama **Decoração (visitantes e estrutura do recinto)** e tem grupos com título:
  - **🐾 Animais · Estrutura do recinto:** pedra, tronco caído, abrigo, bebedouro, comedouro e holofote.
  - **Visitantes:** iluminação e placas, árvores ornamentais, cercas/sebes/portões, mobiliário, canteiros, jardins, água, arcos, bandeiras e monumentos.
- Os **itens de enriquecimento** saíram da decoração e da vegetação. Agora ficam na aba 🧸 **Brinquedos e enriquecimento para os animais**, num grupo próprio.

## 📅 Enriquecimento sazonal (novo)
- Uma vez por estação (janeiro 🍉, abril 🍂, julho 🧣 e outubro 🎃), a equipe pode montar uma atividade especial em cada recinto. O botão fica no painel do recinto e tem a opção **Em todos os recintos**.
- Custa R$ 60 + R$ 12 por animal e dá **+10 no bem-estar por 25 dias**.
- Se um recinto passa **mais de 110 dias** sem nenhuma atividade sazonal, entra em **rotina monótona** e perde 6 pontos de bem-estar. Quem faz a atividade em toda estação nunca leva a penalidade.
- O jogo avisa no início de cada estação e quando faltam 7 dias.

## ⭐ Itens recomendados para o recinto aberto
- Com o painel de um recinto aberto (ex.: “Recinto 3 · Suricato”), as abas de brinquedos, decoração, vegetação e terreno destacam o que serve para aquele recinto: **borda verde brilhante**, selo **⭐ Recomendado** e posição no topo do grupo. Os itens que não servem ficam apagados.

## 🚧 Cercas corrigidas
- **Grade invisível no 3D:** um trecho de código comentado por engano na 2.7 deixava só os postes das cercas de recinto. Agora as barras aparecem entre os postes, e o meio-fio dos caminhos voltou também.
- **Direção aleatória:** as cercas decorativas se ligam sozinhas às vizinhas (norte, sul, leste e oeste), com cantos, junções em T e cruzamentos. Arrastar deixa a linha inteira na direção do arraste.
- **Girar:** tecla **R** ou botão **🔄 Girar** antes de colocar, ou **🔄 Girar peça** no painel de uma cerca já colocada.

## 🚶 Visitantes chegam às áreas novas
- Fora do modo livre, o público se amontoava perto da entrada quando os recintos eram grandes: cada visitante parava no primeiro ponto de onde já via o recinto. Agora cada um vai a um ponto de observação **perto dos animais**, e os visitantes se espalham pelos lotes comprados.

## 🔒 Portão “Apenas funcionários” (novo)
- Fica em ⛲ Decoração → Cercas, sebes e portões e custa R$ 450. Coloque sobre o caminho: **só a equipe passa**, e os visitantes não entram na área reservada.
- Em 2D e 3D é uma grade com faixas amarelas e pretas e uma placa vermelha de acesso proibido.

## 🅿️ Área antes da entrada
- Os lotes entre a bilheteria e a avenida podem ser comprados, mas só para **estacionamento, árvores, plantas, decoração externa e paisagismo**.
- Lojas, lanchonetes, restaurantes, recintos e outras estruturas internas ficam bloqueados ali, e o jogo explica o motivo.

## Técnico
- `FP.VERSION = '2.8.0'`, `FP.VERSION_DATE = '2026-12-19'`, `package.json` 2.8.0 e cache dos arquivos `?v=2800`.
- Novos dados em `config.js`: `FP.DECO_SECTIONS`, `FP.decoSection()`, `FP.TOY_SECTIONS`, `FP.SEASONAL`, `FP.SEASONAL_CFG` e `portao_funcionarios`.
- Novos módulos e funções: `FP.Seasonal` (animals.js), `World.fenceArms/fenceAutoRot/rotateObject`, `World.facadeAllows`, `G.reach` (visitantes) / `G.reachStaff` (equipe) / `G.staffOnly` e `UI.itemFit`.
