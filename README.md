# Products Project

Aplicação composta por um Frontend em Angular e um Backend em .NET, com banco de dados PostgreSQL.

- Deploy (produção): https://products-project-iun7zc3os-daviluquinis-projects.vercel.app/
- Hospedagem:
  - Frontend: Vercel
  - Backend + Database: Northflank
  - 
A URL de produção do Frontend se comunica com o Backend hospedado na Northflank.

FrontEnd:
<img width="1444" height="910" alt="Captura de tela 2025-10-11 184118" src="https://github.com/user-attachments/assets/a18f0dc2-c5d7-423a-860d-b0e7f43a3698" />

BackEnd:
<img width="1904" height="981" alt="Captura de tela 2025-10-09 175541" src="https://github.com/user-attachments/assets/076280e3-01cf-4787-96b5-e64cc9bd1480" />


## Tecnologias

- Frontend: Angular (CLI 20.x), TypeScript
- Backend: .NET 8 (ASP.NET), C#
- Banco de Dados: PostgreSQL
- Outros: Dockerfile (para containerização), HTML/CSS

## Como rodar o projeto localmente

Abaixo um passo a passo para subir Backend e Frontend localmente.

### 1) Pré-requisitos

- Git
- Node.js LTS (18 ou 20) e npm (ou pnpm/yarn)
- Angular CLI (mesma major do projeto)
  ```bash
  npm i -g @angular/cli@20
  ```
- .NET 8 SDK
- PostgreSQL local (opcional se quiser usar seu próprio banco local; em produção é Northflank)

### 2) Clonar o repositório

```bash
git clone https://github.com/DaviLuquini/Products-Project.git
cd Products-Project
```

---

## Backend (.NET + PostgreSQL)

> Observação: ajuste os caminhos conforme a estrutura do seu repositório. Encontre o arquivo `.csproj` do projeto Web/API (ex.: `ProductsService.Api/ProductsService.Api.csproj`).

### 3) Configurar conexão com o banco

Crie/edite o `appsettings.Development.json` (ou `appsettings.json`) no projeto do Backend com sua conexão local do PostgreSQL:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=products_db;Username=postgres;Password=postgres"
  }
}
```

Alternativamente, você pode usar variável de ambiente:

- `ConnectionStrings__DefaultConnection=Host=localhost;Port=5432;Database=products_db;Username=postgres;Password=postgres`

### 4) Restaurar, compilar e executar o Backend

```bash
dotnet restore
dotnet build
dotnet run --project caminho/para/SeuProjeto.Api.csproj
```

- Anote a URL/porta exibida no console (ex.: `http://localhost:5100` ou `https://localhost:7199`).
- A documentação Swagger estará em `/swagger`.

---

## Frontend (Angular)

O frontend está no diretório `ProductsService.Frontend`.

### 5) Instalar dependências

```bash
cd ProductsService.Frontend
npm install
```

### 6) Configurar a URL da API (Backend)

Defina a URL base da API no arquivo de ambientes do Angular (ex.: `src/environments/environment.ts` ou `src/environments/environment.development.ts`), apontando para o Backend que você subiu localmente:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5100' // ajuste a porta conforme a saída do Backend
};
```

Se o projeto usar um serviço de API, verifique se ele consome `environment.apiBaseUrl`.

### 7) Rodar o Frontend

```bash
ng serve
```

- Acesse: http://localhost:4200/
