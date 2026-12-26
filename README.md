# Diário de Treino (offline)

App de academia que roda no navegador e funciona **sem internet**. Depois da primeira abertura, ele fica guardado no celular e abre até em modo avião. Não tem conta nem servidor: os dados ficam no próprio aparelho.

## O que ele faz

- **Montar treino:** escolha o equipamento disponível e os músculos do dia, e o app sugere os exercícios. São 4.413 no catálogo, 702 deles com foto.
- **Divisão semanal:** ABC, ABCD, Push/Pull/Legs, Superior/Inferior ou suas próprias fichas. O app mostra qual é o treino de hoje.
- **Progressão automática:** dupla progressão, linear ou 5/3/1, por exercício. A carga do próximo treino já vem sugerida.
- **Recordes:** aviso de recorde pessoal na hora da série, 1RM estimado (Epley) e gráfico por exercício.
- **Séries especiais:** aquecimento (fica fora do volume e dos recordes), séries por tempo com cronômetro e séries até a falha.
- **Supersérie:** bi-set, tri-set e circuito, com descanso só no fim da rodada.
- **Descanso por exercício:** alerta com som e vibração. Depois de zerar, o cronômetro continua contando (+0:23).
- **Ajuste da ficha:** ao finalizar, o app lista o que mudou em relação à ficha (exercícios trocados, séries, descanso, ordem) e pergunta o que manter.
- **Progresso:** mapa muscular de equilíbrio (séries por semana) e de fadiga, mapa de calor do ano, sequência de semanas treinando e lista de recordes.
- **Corpo:** peso com meta e IMC, e medidas (cintura, quadril, peito, braço, antebraço, coxa, panturrilha, pescoço e % de gordura).
- **Backup:** exporta e importa um arquivo `.json` com tudo (ícone de engrenagem no topo).

## Publicar no GitHub Pages

1. No GitHub, abra o repositório e vá em **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
3. Em um ou dois minutos o app fica em `https://luisbcairo.github.io/academia-offline/`.

No plano gratuito do GitHub, o Pages só funciona com o repositório **público**.

## Instalar no celular

- **iPhone:** abra o endereço no **Safari**, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
- **Android:** abra no **Chrome**, toque no menu **⋮** e depois em **Instalar app**.

Abra o app uma vez com internet. Na engrenagem aparece "Pronto para funcionar sem internet". A partir daí ele abre sem conexão.

## Seus dados

Tudo fica salvo no armazenamento do navegador do aparelho. Se você apagar o app, limpar os dados do navegador ou trocar de celular, os dados não vão junto. Use **Exportar backup** de vez em quando e guarde o arquivo no Drive, no e-mail ou no computador. Para restaurar, use **Importar backup** e escolha entre juntar com o que já existe ou substituir tudo.

No iPhone, o app instalado na tela de início e o Safari guardam os dados separados. Use sempre o app instalado.

## Atualizar o app

Depois de mudar qualquer arquivo, aumente o valor de `VERSION` em `sw.js`. Na próxima abertura com internet, o app mostra "Nova versão do app disponível" com o botão **Atualizar**.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página do app |
| `css/app.css` | Estilos |
| `js/app.js` | Toda a lógica (treino, progressão, estatísticas, backup) |
| `js/body-map.js` | Desenho do corpo para o mapa muscular |
| `catalogo.json` | Catálogo de exercícios |
| `instrucoes.json` | Instruções de execução |
| `img/` | Fotos dos exercícios (início e fim do movimento) |
| `sw.js` | Service worker: guarda tudo para uso offline |
| `manifest.webmanifest`, `icons/` | Instalação como app |

## Créditos

Exercícios do [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (domínio público) e do [openGym](https://github.com/DuarteSantos8/openGym) (textos sob MIT e AGPL-3.0). Desenho do corpo do [MuscleMap](https://github.com/melihcolpan/MuscleMap) (MIT). Detalhes em [NOTICE.md](NOTICE.md).
