🎬 CineWeb - Sistema de Gestão de Cinema
Este projeto é uma aplicação web Single Page Application (SPA) desenvolvida para a disciplina de Desenvolvimento Web Frontend. O sistema simula a administração de um cinema, permitindo o gerenciamento de filmes, salas, sessões e a venda de ingressos com controle de estoque de bomboniere.

🚀 Tecnologias Utilizadas
O projeto foi desenvolvido seguindo estritamente a stack solicitada:


Core: React + Vite (Template TypeScript) 


Estilização: Bootstrap 5 + Bootstrap Icons 


Roteamento: React Router DOM 


Validação: Zod (Esquemas e validação de formulários) 


Backend Simulado: Json-Server (API RESTful) 

HTTP Client: Axios

⚙️ Funcionalidades Implementadas
1. 🎥 Módulo de Filmes 

Listagem visual de filmes cadastrados.

Cadastro completo (Título, Sinopse, Classificação, Gênero, Duração).

Edição e Exclusão de filmes.

2. 🚪 Módulo de Salas 

Cadastro e gerenciamento de salas de exibição.

Definição de capacidade de público.

3. 📅 Módulo de Sessões 

Agendamento de sessões vinculando Filme + Sala + Horário.

Regras de Negócio:

Validação de data não retroativa (não permite agendar no passado).

Máscara de entrada para data/hora (DD/MM/AAAA HH:MM).

4. 🍿 Módulo de Lanches (Extra)
Gerenciamento de produtos da bomboniere.

Controle de quantidade em estoque.

5. 🎟️ Venda de Ingressos (Frente de Caixa) 

Acesso via listagem de sessões.

Seleção de quantidade de ingressos (Inteira/Meia).

Adição de lanches ao pedido com baixa automática no estoque.

Cálculo automático do valor total do pedido.

📦 Como Rodar o Projeto
Este projeto utiliza um backend simulado (json-server) e o frontend (vite). É necessário rodar dois terminais simultaneamente.

Pré-requisitos
Node.js instalado.

Passo a Passo
Instalar dependências: Abra o terminal na pasta do projeto e execute:

Bash

npm install
Iniciar a API (Backend) - Terminal 1: O backend deve rodar obrigatoriamente na porta 3000.

Bash

npm run server
Aguarde aparecer a mensagem: Resources: http://localhost:3000/...

Iniciar o Site (Frontend) - Terminal 2: Abra um novo terminal (não feche o anterior) e execute:

Bash

npm run dev
Acessar: Abra o navegador no endereço indicado (geralmente http://localhost:8080 ou http://localhost:5173).

📂 Estrutura do Banco de Dados (db.json)
O arquivo db.json simula a persistência dos dados e segue a estrutura relacional proposta no diagrama UML:

JSON

{
  "filmes": [],
  "salas": [],
  "sessoes": [],
  "ingressos": [],
  "pedidos": [],
  "lanches": []
}
🎨 Layout e UX
O projeto utiliza um tema visual Branco e Vermelho, inspirado em grandes redes de cinema e streaming.


Feedback Visual: Spinners de carregamento, alertas de erro/sucesso e validação de campos obrigatórios (bordas vermelhas e mensagens de erro).


Responsividade: Uso do Grid System do Bootstrap para adaptação em diferentes telas.

👨‍💻 Autor guilhermegdc
Trabalho acadêmico desenvolvido para a disciplina de Desenvolvimento Web Frontend.