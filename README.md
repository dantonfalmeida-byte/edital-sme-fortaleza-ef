# Portal de Estudos — SME Fortaleza (Professor Efetivo • Banca IMPARH)

Plataforma interativa para preparação ao concurso de **Professor Efetivo da SME Fortaleza** com **Login Anônimo (com nome)**, sincronização em nuvem via **Firebase Auth + Cloud Firestore** (progresso isolado por pessoa) e suporte a **5 disciplinas específicas**.

## Áreas Disponíveis

Todas as áreas compartilham os **Conhecimentos Básicos** (**121 aulas + 100 questões**: Língua Portuguesa, Raciocínio Lógico, Legislação Educacional/Municipal e Temas Pedagógicos/Didática) + a parte específica escolhida antes de entrar:

- 🏃 **Educação Física** (66 aulas do Tiradentes Educação + 25 questões específicas)
- 🧪 **Química** (24 tópicos do edital verticalizado + 25 questões específicas)
- 📚 **Língua Portuguesa — Específica** (24 tópicos + 25 questões específicas)
- 📐 **Matemática** (24 tópicos + 25 questões específicas)
- 🧬 **Biologia** (24 tópicos + 25 questões específicas)

## Recursos

- **Login Anônimo com Nome + Escolha de Área (Firebase):** cada usuário possui UID próprio, vê apenas o seu progresso/área e pode trocar de área mantendo as matérias básicas salvas.
- **Edital Verticalizado & Aulas em Janela Lateral:** filtros por bloco, disciplina, formato (Teoria vs. Questões) e status.
- **Cronograma Interativo (16 Semanas):** rodízio inteligente entre matérias para variar todos os dias + modo **Mix Livre (3 Matérias Diferentes)**.
- **Banco de Questões (225 no total — 125 por área):** gabarito e comentário revelados após responder, placar de acertos/erros, **Assunto que Mais Acertou**, **Assunto que Mais Errou** e Caderno de Erros.

## Publicação

- **Cloudflare Workers Static Assets:** `cf deploy .`
- **Firebase Auth + Firestore Rules:** `npx -y firebase-tools@latest deploy --only auth,firestore`
