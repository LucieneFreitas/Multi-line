# 🎯 Justify-Content Explicado - Playground Interativo

![preview](./.github/preview.png)

Este repositório contém um Playground Interativo focado em um dos tópicos mais importantes e complexos do Flexbox: o controle de layout multi-linha. Você pode experimentar as propriedades flex-wrap e align-content para dominar a distribuição de itens e linhas no Eixo Transversal.

---

## 🧐 Entendendo o Layout Multi-linha

Quando o Flexbox não consegue colocar todos os Itens em uma única linha (o comportamento padrão,  `nowrap` ), precisamos forçar uma quebra de linha (`nowrap`). É neste momento que a propriedade `align-content` se torna crucial para distribuir o espaço entre essas novas linhas.

| Valor | Função |
| :--- | :--- |
| **nowrap** | Não quebra a linha; força todos os itens a ficarem em uma única linha. |
| **wrap** | Permite que os itens quebrem para uma nova linha quando o espaço acaba. |
| **wrap-reverse** | Permite a quebra, mas inverte a ordem das linhas (começa de baixo para cima).
 |

---

## ✨ Alinhamento de Linhas `align-content`

Essa propriedade, também aplicada ao Container, controla a distribuição de espaço ENTRE AS LINHAS no Eixo Transversal.

**Importante:** O `align-content` SÓ FUNCIONA quando `flex-wrap: wrap` ou `wrap-reverse` está ativado e existem múltiplas linhas. Ele não afeta uma linha única.


| Valor | Alinhamento/Distribuição |
| :--- | :--- |
| **`stretch` (Padrão)** | As linhas esticam para ocupar todo o espaço vertical restante do Container. |
| **`center`** | As linhas são agrupadas e centralizadas no Eixo Transversal. |
| **`space-between`** | Distribui o espaço uniformemente entre as linhas (topo e base ficam nas bordas). |
| **`space-around`** | Distribui espaço ao redor de cada linha (o espaço nas bordas é metade do espaço entre as linhas). |
| **`flex-start` / `flex-end`** | Agrupa as linhas no início ou no final do Container. |

