# Créditos e licenças de terceiros

O código do app foi escrito para este projeto. Os dados e desenhos abaixo vêm de outros projetos abertos e seguem as licenças deles.

## Exercícios com foto: free-exercise-db

`catalogo.json` (entradas com `fe` na posição 10), as instruções correspondentes em `instrucoes.json` e as fotos em `img/` vêm do [free-exercise-db](https://github.com/yuhonas/free-exercise-db), de Ollie Jennings (yuhonas). O projeto está em domínio público pela licença [Unlicense](https://unlicense.org/). As fotos foram reduzidas e agrupadas em folhas WebP, e os nomes foram traduzidos para o português.

## Exercícios sem foto: openGym

As entradas com `og` em `catalogo.json` e os textos correspondentes em `instrucoes.json` vêm do catálogo do [openGym](https://github.com/DuarteSantos8/openGym), de Duarte Santos e colaboradores:

- As entradas marcadas `"textSource": "exercisedb"` no openGym (nomes, músculos e instruções em inglês) vêm do ExerciseDB v1, via [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset), sob a licença MIT reproduzida abaixo.
- As demais entradas e todas as traduções para o português foram escritas para o openGym e estão sob a **GNU AGPL v3.0** (texto completo em [`LICENSES/AGPL-3.0.txt`](LICENSES/AGPL-3.0.txt)). Esses dados são redistribuídos aqui sob a mesma licença, na forma de JSON legível, que é a própria fonte.

As fotos e animações do openGym (Gym Visual) **não** foram usadas: elas são licenciadas apenas para o app openGym.

```
MIT License

Copyright (c) 2026 Hasan Emir Yıldırım

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation and data files (the "Software"),
to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Desenho do corpo: MuscleMap

O mapa muscular (`js/body-map.js`) usa a geometria do [MuscleMap](https://github.com/melihcolpan/MuscleMap), de Melih Colpan, sob licença MIT, a partir da conversão feita pelo openGym. O aviso de licença completo está no topo do próprio arquivo.
