# O que depende de você

Em ordem de impacto. Tudo que está pendente aparece **destacado em amarelo** quando você roda
`npm run dev`, e **some sozinho em produção**. O CI falha se algum "TODO" escapar para o site.

## 1. Arquivos que faltam (maior impacto)

> O PDF do CV já está no site. Sempre que mudar experiência ou habilidades, rode
> `npm run build && npm run cv:pdf` e faça commit dos dois PDFs.

- [ ] **Foto de perfil**: `public/images/profile.webp` (800×1000). Hoje aparece o monograma "GC"
- [ ] **Prints dos projetos**: ver `docs/prints-necessarios.md`. Comece pelo Personal Manager

## 2. Experiência (`data/experience.ts`)

Biopark e Benfatto estão **ocultos** no site até terem cargo e data.

- [ ] Sicredi: mês de início (`start: "AAAA-MM"`) e um resultado mensurável
- [ ] Biopark: cargo, início, fim. Confirme os 3 bullets e apague o `[TODO]` deles
- [ ] Benfatto: cargo, início, fim, 3–5 conquistas e stack
- [ ] Formação: instituição e ano de início
- [ ] Hackathon Biopark: colocação ou prêmio, se houve

## 3. Habilidades (`data/skills.ts`)

- [ ] **Power BI e Traefik** já apontam para a Biopark, mas só contam como "uso em produção"
      depois que a Biopark tiver cargo e data (item 2). Até lá aparecem como "uso com frequência"
- [ ] **C# / .NET**: confirme o nível e apague o `confirm: true` (até lá não aparece em produção)

## 4. Números dos cases (`content/projects/*.mdx`)

Os trechos `[TODO]` somem em produção; se a seção inteira ficar vazia, o título some junto.

- [ ] Personal Manager: métrica de impacto confirmada com o cliente
- [ ] Contagem de pessoas: período, precisão contra contagem manual, decisão tomada com os dados
- [ ] Migração RPA: período, status, nº de processos migrados ou tempo economizado
- [ ] Maschio & Soares: link de produção (`liveUrl`) e retorno do escritório
- [ ] Submita: colocação no hackathon, nº de artigos ou avaliadores
- [ ] Escalas Life: nº de voluntários e tempo economizado
- [ ] Previsão de atoleiros: acurácia/F1 e nota ou retorno da banca
- [ ] Escalas Life: confirmar quais itens de "Evolução do produto" foram seus para mover para "Minhas entregas"
- [ ] Carteira: prints sem valores reais (use dados de exemplo) para trocar a capa ilustrativa
- [ ] Sistema jurídico e agendamento da SB Inovações: confirmar com os clientes se podem aparecer pelo nome e com prints
- [ ] App de cuidados do bebê: o case não cita nome nem a parte de saúde da família (internação, prematuro, pós-parto); revisar se quer mostrar mais

## 5. Case de Power BI

- [ ] Montar o dashboard seguindo `docs/roteiro-dashboard-bi.md` e publicar (apagar `draft: true`)

## 6. Domínio

- [ ] Trocar o `portfolio-tau-kohl-48.vercel.app`: ver `docs/dominio.md`

## 7. Música

- [ ] IDs de vídeos do YouTube e fotos em `data/music.ts`. Sem eles, as seções ficam ocultas

## 8. Decisões

- [ ] Revisar os textos em inglês com alguém fluente
