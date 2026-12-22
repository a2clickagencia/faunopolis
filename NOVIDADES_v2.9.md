# Faunópolis 2.9.0: novidades (22/12/2026)

Versão de revisão, correções e otimização para o navegador. Saves das versões anteriores continuam funcionando (testado com jogos salvos na 2.7.0 e na 2.8.0).

## 🅿️ Pátio de concreto antes da entrada
- A área entre a bilheteria e a avenida deixou de ser mato, lago e floresta. Agora é um **pátio de concreto com vagas pintadas**, em 2D, em 3D e no minimapa.
- Os lotes dali **continuam à venda**, só para estacionamento, árvores, plantas, decoração externa e paisagismo. O lote comprado é entregue **limpo e plano**, com grama, pronto para construir. Ctrl+Z desfaz a compra.
- Lotes dessa área comprados em versões anteriores ficam como estão.

## 🏙️ 3D mais leve no navegador
- Fora do terreno adquirido: árvores simplificadas e sem sombra, sem grama nem plantas rasteiras.
- Terreno detalhado só onde o tipo de chão muda (margens de lago, bordas de bioma).
- Cercas, postes, meio-fio e pessoas com menos polígonos; grama um pouco menos densa.
- Mexer no chão recalcula só a região alterada, e não mais o mapa inteiro.
- No modo automático, computadores com vídeo integrado começam na qualidade **Média**. Dá para trocar em ☰ Menu → Gráficos 3D.

| Medido em um notebook com Intel Iris Xe, qualidade alta | 2.8.0 | 2.9.0 |
|---|---|---|
| Zoológico pequeno: triângulos por quadro | 590 a 637 mil | cerca de 150 mil |
| Zoológico pequeno: tempo de desenho por quadro | 17,8 a 21,0 ms | 12,1 a 15,4 ms |
| Zoológico pequeno: pausa ao mudar o chão | 115 a 198 ms | 17 a 25 ms |
| Mapa lotado no criativo: triângulos por quadro | cerca de 1 milhão | cerca de 725 mil |
| Mapa lotado no criativo: pausa ao mudar o chão | 108 a 335 ms | 27 a 53 ms |

No mapa lotado, o tempo de desenho por quadro ficou parecido com o da 2.8 nesse notebook.

## ↶ Desfazer (Ctrl+Z) refeito
- Desfaz **só a ação**. Antes, desfazer um banco colocado há horas também apagava a receita e os nascimentos desde então.
- Não deixa desfazer a criação de um recinto que já tem animais.

## 🐾 Correções
- **Visitantes no primeiro dia:** um zoológico aberto depois das 8h não recebia ninguém até o dia seguinte. Agora recebe.
- **Superlotação:** ao liberar a área de um recinto, os animais podiam ir todos para o mesmo destino e passar da capacidade.
- **Terreno:** a ferramenta não alaga mais o recinto inteiro de animais que precisam de terra firme.
- **Filhotes** de mãe em quarentena sem recinto de origem ficam com ela na quarentena.
- **Ctrl+S** salva o jogo (antes movia a câmera), e a câmera não fica mais andando sozinha ao trocar de janela.
- **Volume e silenciar** são lembrados entre partidas.
- Continuar um jogo salvo ao sair para o menu não o traz mais pausado.
- **Salvamento danificado:** o jogo tenta a cópia de segurança e avisa, em vez de travar.

## 💻 App do Windows
- Os manuais do menu Ajuda são abertos de uma pasta que o Windows consegue ler, e há um item novo para o Manual de instalação.
- Abrir o jogo duas vezes mostra a janela que já está aberta, para duas cópias não gravarem no mesmo salvamento.
- A cópia de segurança (`.bak`) guarda um ponto mais antigo, e não a gravação de segundos atrás.

## Técnico
- `FP.VERSION = '2.9.0'`, `FP.VERSION_DATE = '2026-12-22'`, `package.json` 2.9.0 e cache dos arquivos `?v=2900`.
- `World.isLot`, `Render.paintLot`, `buildTerrainIndex`, `snapSeams`, `terrainNormals`, `rebuildLot` e `integratedGpu` (render3d.js). `undo.js` reescrito.
