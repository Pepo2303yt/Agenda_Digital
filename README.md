# Agenda Digital - Gerenciamento de Contatos

Este projeto é uma aplicação web de gerenciamento de contatos, desenvolvida como atividade prática da disciplina de Aplicação de Banco de Dados. O sistema permite realizar operações de CRUD (Create, Read, Update, Delete) com persistência de dados em nuvem.

## Tecnologias Utilizadas
- **Front-end:** HTML5, CSS3 (Bootstrap 5) e JavaScript (Vanilla JS).
- **Backend-as-a-Service (BaaS):** Google Firebase (Cloud Firestore).
- **Hospedagem:** GitHub Pages.
- **Ícones:** Bootstrap Icons.

## Funcionalidades
- **Criar/Editar:** Cadastro e atualização de contatos com campos de nome, telefone, e-mail e aniversário.
- **Listagem:** Visualização dinâmica dos contatos em tabela.
- **Busca:** Consulta filtrada por nome em tempo real.
- **Exclusão:** Remoção de registros com confirmação via interface.

## Requisitos de Segurança
A aplicação implementa **Security Rules** no Firestore para proteger a integridade dos dados:
- **Leitura:** Permitida publicamente para visualização da agenda.
- **Escrita/Edição:** Validada para garantir que apenas dados estruturados sejam salvos no banco.
- **Exclusão:** Controlada por regras que validam a existência do documento.

## Estrutura do Projeto
- `index.html`: Estrutura da interface (formulários e tabela).
- `app.js`: Lógica de integração com o Firebase SDK e manipulação do DOM.
- `style.css`: Estilização complementar ao framework Bootstrap.

## Como Executar
O projeto encontra-se hospedado e pode ser acessado através do link:
https://pepo2303yt.github.io/Agenda_Digital/

---

## Autores
- **Pedro Cruz e Enzo Padilha**
- Data de entrega: 22/06/2026
