# Faunópolis 2.7: correções e otimização

Versão 2.7.0, de 12 de dezembro de 2026. Atende à especificação técnica de correções do playtest. Os saves das versões anteriores continuam funcionando.

| Item | Sistema | O que foi feito |
|---|---|---|
| 3D | Renderização e câmera | Malhas ultra low-poly, flat shading, recorte que não muda ao girar, sombras mais leves |
| 2.1 | Expansão de terreno | O preço de cada lote fica fixo durante toda a partida |
| 2.2 | Painel de Finanças | Receitas de lojinhas, restaurantes e bebidas aparecem separadas, com subtotal |
| 2.3 | Decoração | Ícone corrigido e 33 itens novos de decoração |
| 2.4 | Visitantes | Circulam pelo zoológico inteiro, não só pela primeira calçada |

## ⚡ 3D muito mais leve (prioridade máxima)
- **Girar a câmera não trava mais.**
  - Antes, cada giro refazia o recorte de dezenas de milhares de peças (grama, cercas, árvores).
  - Agora a área preparada é um quadrado em volta do ponto que a câmera olha. Girar não muda essa área. No teste, o recorte foi refeito 0 vezes em 120 quadros de rotação.
- **Índice espacial:** as peças ficam agrupadas em células de 8×8 tiles. Quando a câmera anda, só as células visíveis são copiadas.
- **Ultra low-poly e flat shading:**
  - no máximo 8 segmentos por esfera, cilindro e cone;
  - copas com 80 faces;
  - animais com cerca de 2,5× menos triângulos;
  - tufos de grama com 5 triângulos (antes 27).
- **Sombras:** mapa de no máximo 2048 px (antes 4096). Ele é refeito a cada 3 quadros, ou na hora quando a câmera anda. Meio-fios e trilhos de cerca não projetam mais sombra.
- **Pixel ratio no máximo 1,5.** A câmera, as cores e a detecção de mudanças do parque não fazem mais trabalho repetido a cada quadro.
- **Teste na mesma cena** (22 recintos, cerca de 70 animais, 1.100 objetos, qualidade alta):
  - triângulos: 1,95 milhão → 0,89 milhão (−54%);
  - draw calls: 243 → 163 (−33%);
  - tempo médio girando a câmera: 58,8 → 29,0 ms (−51%);
  - pior quadro: 388 → 185 ms (−52%).

## 🗺️ Preço fixo dos lotes
- Comprar um lote **não encarece mais os outros**.
- Cada lote tem um valor fixo, calculado uma vez a partir da água, da mata nativa e da distância até a entrada: `5.000 × fator`.
- Nos saves antigos, os preços são congelados ao carregar o jogo.

## 💰 Finanças com lojinhas e restaurantes
- "Receitas de hoje" sempre mostra estas linhas, mesmo com valor zero:
  - Ingressos;
  - Lojinhas (souvenirs);
  - Restaurantes e lanchonetes;
  - Bebidas e sorvetes.
- Em seguida vêm o subtotal **Lojinhas e restaurantes**, as outras receitas e o **Total** do dia.
- "Últimos 30 dias" também separa as receitas por grupo.
- Os visitantes agora fazem **compras por impulso** ao passar em frente a lanchonetes e quiosques, e vão à loja no meio do passeio. Com isso o comércio fatura desde o primeiro dia.

## ⛲ Decoração: ícone corrigido e 33 itens novos
- **Ícone corrigido.** O botão "Decoração e enriquecimento" usava o emoji 🪨, que muitos Windows não têm e que aparecia como um retângulo vazio. Agora usa ⛲. A placa dos recintos trocou 🪧 por 🏷️ pelo mesmo motivo.
- **Miniaturas maiores** no menu de decoração.
- **33 itens novos** para as áreas de visitantes. Todos somam beleza e têm desenho 2D e modelo 3D:
  - **Árvores ornamentais:** topiaria redonda, topiaria de elefante, palmeira imperial, jacarandá e bordo.
  - **Cercas e sebes:** cerca viva, sebe de hortênsias, cerca de madeira, gradil de ferro e cerca de bambu.
  - **Mobiliário:** banco de jardim, lixeiras de reciclagem (funcionam como lixeira) e casinha de passarinho.
  - **Canteiros:** vaso de flores, tulipas, girassóis, lavanda e roseiral.
  - **Jardins:** de suculentas, tropical e zen.
  - **Água:** laguinho de carpas, espelho d'água e fonte de pedra.
  - **Arcos (podem ficar sobre o caminho):** arco de flores, pórtico e pergolado.
  - **Bandeiras e monumentos:** mastro com bandeira, varal de bandeirolas, relógio de praça, totem, escultura de folha e coreto.

## 🚶 Visitantes circulam por todo o zoológico
- **Passo completo:** antes o visitante parava em cada tile e, em 4×/8× ou com poucos quadros por segundo, andava bem mais devagar. Agora o passo é consumido por inteiro. O mesmo vale para os funcionários.
- **Recinto escolhido com peso:** antes todos iam ao recinto mais próximo, que era sempre o da primeira fileira. Agora cada visitante mede a distância pela rede até **todos** os recintos não vistos e escolhe com peso: distância, sorteio, quantos já estão indo para lá e se o recinto tem animais.
- **Visita mais longa e mais rápida:** 3,0 tiles/s (antes 1,5), permanência de 6 a 11 h e necessidades mais lentas.
- **Resultado no teste** com 5 recintos em duas fileiras:
  - na 2.6, 3 recintos ficaram sem nenhuma visita;
  - na 2.7, todos foram visitados de forma equilibrada e a satisfação ficou em 89–91%.
