# Faunópolis 2.6: revisões do playtest

## 🎨 Modo criativo (novo)
- Novo botão **🎨 Modo criativo** no menu inicial.
- **Mapa inteiro aberto:** todos os lotes até a entrada já são seus.
- **Tudo desbloqueado:** todas as espécies, construções e itens, como no estágio 5.
- **R$ 10.000.000 para começar.** É bastante dinheiro, mas não é infinito, então as escolhas ainda importam.
- Reputação inicial 40 e um tratador extra.
- É bom para montar o zoológico dos sonhos, testar layouts e tirar fotos.

## 🛤️ Caminhos com 6 materiais
- O botão de caminhos virou **Caminhos e pisos (C)**:

  | Material | Preço por tile |
  |---|---|
  | Intertravado (o de antes) | R$ 12 |
  | Terra batida | R$ 6 |
  | Pedra rústica | R$ 18 |
  | Deck de madeira | R$ 22 |
  | Paralelepípedo | R$ 16 |
  | Concreto | R$ 14 |

- **Escolha o piso antes de construir**, ou passe o piso novo por cima de um caminho que já existe para **trocar o material**. Na troca você paga só o preço do piso novo.
- Cada material tem a sua textura no 2D, no 3D e no minimapa.
- A tecla **C** volta ao último piso usado.
- Pedra rústica, deck e paralelepípedo dão **+1 de beleza** por tile e deixam o caminho mais bonito para os visitantes.
- Saves antigos continuam iguais: os caminhos antigos são de intertravado.

## 🧸 Brinquedos equilibrados (de 17 para 42)
- Os animais agora estão em **10 grupos**: Primatas, Aves, Felinos, Outros predadores, Herbívoros, Gigantes, Mamíferos pequenos, Répteis, Nadadores e Criaturas fantásticas.
- **Todos os grupos têm a mesma quantidade de opções:**
  - 4 brinquedos próprios;
  - 2 brinquedos que servem para todos (bola e caixa de petiscos);
  - 2 itens de enriquecimento.
- Antes os primatas tinham muito mais brinquedos que os outros. Agora isso acabou.
- **25 brinquedos novos:**
  - banho para aves e argolas;
  - caixa-esconderijo e plataforma de madeira;
  - osso de couro, trilha de cheiro e cabo de guerra;
  - toca para cavar, bloco de sal, feno suspenso e tronco para empurrar;
  - chuveiro, poça de lama e caixa de areia;
  - labirinto de tubos e ninho de feno;
  - pedra aquecida, tronco oco e lâmpada de calor;
  - pilha de galhos, peixe no gelo e bolhas (na água);
  - pedra rúnica, fonte estelar e ninho dourado.

## 🌳 Enriquecimento com alcance maior
- **Escalada** agora atende primatas, felinos e mamíferos pequenos.
- **Cupinzeiro** atende mamíferos pequenos, predadores e répteis.
- **Bloco de gelo** atende nadadores, felinos, gigantes e predadores.
- **4 itens novos:**
  - Poleiro alto de galhos: aves e primatas.
  - Banho de areia: aves, herbívoros e gigantes.
  - Rochas para tomar sol: répteis e criaturas fantásticas.
  - Pequena cascata: nadadores e herbívoros.
- Um item de enriquecimento do grupo do animal conta como o enriquecimento dele.

## 🌿 Muito mais vegetação (de 17 para 54 plantas)
- **Cada bioma tem 10 plantas**, e todo animal gosta das 10 plantas do seu bioma. Assim a zebra tem tantas opções quanto o babuíno.
- **37 plantas novas:**
  - **Savana:** marula, eufórbia-candelabro, babosa (aloe), capim-dourado, flamboyant e papiro.
  - **Brasil (tropical e cerrado):** pequi, buriti e orquídeas.
  - **Pantanal (aquático e pântano):** vitória-régia, taboa e lótus.
  - **Deserto:** agave, tamareira, rosa-do-deserto e capim-do-deserto.
  - **Ásia (temperado):** cerejeira, bordo-japonês, pinheiro-japonês (bonsai) e azaleia.
  - **Polar (nevado):** bétula, abeto, salgueiro-ártico, musgo, urze, mirtilo, flores da tundra, pinheiro-anão e rocha com líquen.
  - **Fantástico:** cogumelo gigante, flor lunar, salgueiro de luz, arbusto de ametista, lírio espiritual, árvore prateada, videira arcana e samambaia estelar.

## 🕸️ Viveiros fechados para aves e primatas
- Os recintos de **aves que voam** (todas, menos avestruz e ema) e de **primatas** viram **viveiros telados** sozinhos, assim que esses animais entram.
- **No 3D:** paredes altas de tela, postes de metal e teto de tela.
- **No 2D:** cerca de tela metálica com postes quadrados e uma trama de tela por cima do recinto.

## 💡 Iluminação
- **Raio de alcance visível:** ao escolher onde pôr um poste ou holofote, aparece o círculo de alcance da peça e dos postes próximos, com o texto "alcance N tiles". Ao selecionar uma luz, o círculo também aparece.
- **Luz menos estourada:** no 2D, os postes vizinhos não somam o brilho até ficar branco. No 3D, o brilho foi reduzido e o círculo de luz agora tem o tamanho exato do alcance.

## 🗺️ Preço dos terrenos
- **Antes:** o preço dobrava rápido a cada lote comprado.
- **Agora:** o preço depende do **terreno** e da **localização**:
  - base de R$ 5.000;
  - lotes com água ou mata nativa custam um pouco mais;
  - lotes perto da entrada custam um pouco mais.
- O aumento por lote comprado é suave e tem limite de +60%.
- Com a ferramenta de terreno, **o preço aparece em cima de cada lote**.

## ⚡ Desempenho (PC e celular)
- Plantas e brinquedos novos no 3D têm poucos polígonos.
- Os viveiros usam malhas instanciadas com recorte pela câmera, então só o que está na tela é desenhado.
- No 2D, os desenhos novos ficam em cache, como os antigos.
