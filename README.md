# 🎬 Backend Cubos - Sistema de Gerenciamento de Filmes

Um sistema backend desenvolvido com NestJS para gerenciamento de filmes, incluindo autenticação de usuários, upload de imagens com S3, notificações por email com RESEND e CRUD de filmes.

## 🚀 Tecnologias Utilizadas

### Tecnologias
- ## NestJS
- ## PostgreSQL
- ## Prisma ORM
- ## AWS S3
- ## Resend
- ## JWT
- ## bcrypt
- ## Docker

## 📁 Estrutura do Projeto

```
src/
├── app.module.ts                 # Módulo principal da aplicação
├── main.ts                       # Arquivo de entrada da aplicação
├── config/
│   └── env.ts                   # Configurações de ambiente
├── modules/
│   ├── auth/                     # Módulo de autenticação
│   │   ├── auth.module.ts
│   │   ├── controllers/
│   │   │   └── auth.controller.ts
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   ├── guards/
│   │   │   └── jwt.guards.ts
│   │   └── strategies/
│   │       └── jwt.strategy.ts
│   ├── users/                    # Módulo de usuários
│   │   ├── controllers/
│   │   │   └── users.controller.ts
│   │   └── services/
│   │       └── users.service.ts
│   ├── movies/                   # Módulo de filmes
│   │   ├── controllers/
│   │   │   └── movies.controller.ts
│   │   └── services/
│   │       └── movies.service.ts
│   ├── upload/                   # Módulo de upload
│   │   ├── upload.module.ts
│   │   ├── upload.controller.ts
│   │   ├── upload.service.ts
│   │   └── s3.service.ts
│   └── email/                    # Módulo de email
│       └── email.service.ts
└── prisma/
    ├── prisma.module.ts
    ├── prisma.service.ts
    └── schema.prisma             # Schema do banco de dados
```

## 🗄️ Modelos do Banco de Dados

### User
- `id` - Identificador único (UUID)
- `name` - Nome do usuário
- `email` - Email único do usuário
- `password` - Senha criptografada
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `movies` - Relacionamento com filmes

### Movies
- `id` - Identificador único (UUID)
- `title` - Título do filme
- `popularity` - Popularidade do filme
- `duration` - Duração em minutos
- `releaseDate` - Data de lançamento
- `synopsis` - Sinopse do filme
- `imageUrl` - URL da imagem
- `budget` - Orçamento do filme
- `originalLanguage` - Idioma original
- `vote` - Avaliação do filme
- `revenue` - Receita do filme
- `genres` - Gêneros do filme (enum)
- `trailerUrl` - URL do trailer
- `userId` - ID do usuário que criou
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização

### Token
- `id` - Identificador único (UUID)
- `token` - Token único
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização

### Genre (Enum)
- ACTION, ADVENTURE, COMEDY, DRAMA, HORROR, SCIENCE_FICTION

## 🔧 Funcionalidades

### 🔐 Autenticação
- Registro de usuários com validação
- Login com JWT
- Middleware de autenticação
- Proteção de rotas sensíveis

### 🎬 Gerenciamento de Filmes
- CRUD completo de filmes
- Upload de imagens para AWS S3
- Sistema de gêneros
- Relacionamento com usuários

### 📧 Sistema de Notificações
- Envio de emails via Resend
- Notificações de lançamento de filmes

## Notificação chegando:
![notificação outtlook](https://github.com/user-attachments/assets/efea3c58-8db6-4cbf-94b6-693414d760bc)

## E-mail real:
![filme no email](https://github.com/user-attachments/assets/b56454aa-f207-4a51-8538-6a66bc840492)


### ☁️ Upload de Arquivos
- Integração com AWS S3
- Upload de imagens de filmes

## 🚀 Como Iniciar o Projeto

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Docker e Docker Compose
- Conta AWS (para S3)
- Conta Resend (para emails)

### 1. Clone o repositório
```bash
git clone https://github.com/danilobarros3/backend-cubos
cd backend-cubos
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Database
DATABASE_URL="postgresql://root:root@localhost:5432/database"

# JWT
JWT_SECRET="seu-jwt-secret-aqui"

# AWS S3
AWS_BUCKET_NAME="seu-bucket-name"
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="sua-access-key"
AWS_SECRET_ACCESS_KEY="sua-secret-key"

# Resend
RESEND_API_KEY="sua-resend-api-key"

# Server
PORT=3334
```
### 4. Inicie a aplicação
```bash
npm run start:dev
```

A aplicação estará disponível em `http://localhost:3334`

## 🔗 Endpoints da API

### Autenticação
- `POST /api/auth/createUser` - Registro de usuário
- `POST /api/auth/login` - Login de usuário
- `POST /api/auth/logout` - Logout de usuário
- `POST /api/auth/resetPassword` - Reset de senha

### Filmes
- `GET api/movies/getMovies` - Listar todos os filmes
- `GET api/movies/getMoviesById/:id` - Buscar filme por ID
- `POST api/movies/createMovie` - Criar filme
- `PUT api/movies/updateMovie/:id` - Atualizar filme
- `DELETE api/movies/deleteMovie/:id` - Deletar filme

### Upload
- `PATCH api/movies/updateImageByMovieId/:id ` - Atualizar upload específico

## 🛠️ Desenvolvimento

### Estrutura de Módulos
O projeto segue a arquitetura modular do NestJS, onde cada funcionalidade é organizada em módulos independentes com suas próprias responsabilidades.

## 📄 Licença

Este projeto está sob a licença MIT.

## 🙏 Agradecimentos

Agradeço à **Cubos Tecnologia** pela oportunidade de participar deste processo seletivo e pela chance de demonstrar minhas habilidades técnicas através deste projeto.

Att,
Danilo Vieira Barros

