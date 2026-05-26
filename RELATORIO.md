# Relatório Técnico de Implementação — Atividades 3 e 4

Este documento descreve a arquitetura, estrutura de arquivos, fluxo de dados e guia de testes para as Atividades 3 (Backend com NodeJS e MongoDB) e 4 (Frontend com Angular).

---

## 1. Estrutura de Pastas e Arquivos

### Backend (Atividade 3)
* `app.js` — Ponto de entrada do servidor Express. Gerencia o CORS, parses e a lógica de conexão com o MongoDB (Atlas + In-Memory Fallback).
* `.env` — Configurações sensíveis (porta do servidor e URI de conexão do MongoDB Atlas).
* `seed.js` — Script para limpar o banco de dados e inserir a massa de dados inicial oficial fornecida pelo professor.
* `models/Aluno.js` — Modelo Mongoose contendo o Schema e validações do Aluno e suas respectivas disciplinas.
* `aluno-routes.js` — Rotas Express que expõem os endpoints REST necessários.

### Frontend (Atividade 4)
* `src/app/interfaces/aluno.ts` — Interfaces TypeScript (`IAluno` e `IDisciplina`) que tipam os dados recebidos da API.
* `src/app/services/aluno.service.ts` — Serviço Angular responsável por realizar as requisições HTTP (`HttpClient`) para o backend na porta 3000.
* `src/app/app-module.ts` — Configuração do módulo central para injetar o `provideHttpClient()`.
* `src/app/aluno/aluno.ts` e `aluno.html` — Componente e view da tela principal (Listagem de alunos, barra de busca e modal de detalhes).
* `src/app/aluno/aluno-detalhe/aluno-detalhe.ts` e `aluno-detalhe.html` — Componente de modal com Formulário Reativo (`FormArray`) para edição de dados do aluno e suas disciplinas.

---

## 2. Implementação do Backend (API & MongoDB)

### Conexão Resiliente com MongoDB
Em `app.js`, a conexão é dinâmica. Se a porta padrão do MongoDB Atlas (`27017`) estiver bloqueada pela rede física local, o servidor captura a falha em 5 segundos e inicia o `mongodb-memory-server` em memória no próprio processo, populando o banco automaticamente:
```javascript
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('✅ Conectado ao MongoDB Atlas!');
    } catch (err) {
        console.warn('⚠️ Erro ao conectar no MongoDB Atlas. Usando Fallback Em Memória...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        await mongoose.connect(uri);
        console.log('✅ Conectado ao MongoDB Em Memória!');
        await popularBancoSeVazio();
    }
};
```

### Schema de Dados (`models/Aluno.js`)
O model espelha a estrutura JSON exigida, aninhando um subdocumento para a grade de disciplinas:
```javascript
const disciplinaSchema = new mongoose.Schema({
    codigo: { type: String, required: true },
    nome: { type: String, required: true },
    professor: { type: String, required: true }
}, { _id: false });

const alunoSchema = new mongoose.Schema({
    ra: { type: String, required: true, unique: true },
    nome: { type: String, required: true },
    disciplinas: [disciplinaSchema]
});
```

### Endpoints Desenvolvidos (`aluno-routes.js`)
1. **`GET /alunos`** — Busca e retorna a listagem de todos os alunos.
2. **`GET /alunos/:ra`** — Busca e retorna os dados de um aluno específico pelo RA.
3. **`GET /alunos/:ra/disciplinas`** — Retorna a grade de disciplinas de um determinado aluno.
4. **`PUT /alunos/:ra`** — Recebe `nome` e `disciplinas` no body e atualiza de forma segura usando `{ new: true, runValidators: true }`.

---

## 3. Implementação do Frontend (Angular & HTTP)

### Integração HTTP (`aluno.service.ts`)
O serviço encapsula as chamadas HTTP para o backend:
```typescript
@Injectable({ providedIn: 'root' })
export class AlunoService {
  private apiUrl = 'http://localhost:3000/alunos';
  constructor(private http: HttpClient) {}

  getAlunos(): Observable<IAluno[]> { return this.http.get<IAluno[]>(this.apiUrl); }
  getAlunoByRa(ra: string): Observable<IAluno> { return this.http.get<IAluno>(`${this.apiUrl}/${ra}`); }
  getDisciplinasByRa(ra: string): Observable<IDisciplina[]> { return this.http.get<IDisciplina[]>(`${this.apiUrl}/${ra}/disciplinas`); }
  updateAluno(ra: string, aluno: Partial<IAluno>): Observable<IAluno> { return this.http.put<IAluno>(`${this.apiUrl}/${ra}`, aluno); }
}
```

### Formulário Reativo (`aluno-detalhe.ts`)
O modal de edição usa `FormArray` para permitir a adição e remoção dinâmica de disciplinas na tela e validação em tempo real:
```typescript
this.formAluno = new FormGroup({
  ra: new FormControl({ value: '', disabled: true }, Validators.required),
  nome: new FormControl('', [Validators.required, Validators.minLength(2)]),
  disciplinas: new FormArray([])
});
```

---

## 4. Guia de Testes via Postman

Para testar a API de forma isolada usando o Postman:

### 1. Listar Alunos
* **Método:** `GET`
* **URL:** `http://localhost:3000/alunos`
* **Resposta esperada:** Array JSON com os 3 alunos oficiais da instituição.

### 2. Consultar Aluno por RA
* **Método:** `GET`
* **URL:** `http://localhost:3000/alunos/1`
* **Resposta esperada:** Dados de "João Pedreiro".

### 3. Listar Disciplinas de um Aluno
* **Método:** `GET`
* **URL:** `http://localhost:3000/alunos/1/disciplinas`
* **Resposta esperada:** Array contendo as disciplinas vinculadas ao RA 1.

### 4. Atualizar Aluno (PUT)
* **Método:** `PUT`
* **URL:** `http://localhost:3000/alunos/1`
* **Headers:** `Content-Type: application/json`
* **Body (Raw JSON):**
```json
{
  "nome": "João Pedreiro Editado",
  "disciplinas": [
    {
      "codigo": "MAT101",
      "nome": "Matemática Aplicada",
      "professor": "Prof. Carlos Magno"
    },
    {
      "codigo": "GEO101",
      "nome": "Geografia Física",
      "professor": "Prof. Ana Maria"
    }
  ]
}
```
* **Resposta esperada:** Objeto do aluno atualizado com os novos dados.

---

## 5. Como Iniciar e Rodar Tudo Localmente

1. **Subir a API Backend:**
   No diretório raiz (`Atividade Backend`):
   ```bash
   npm run dev
   ```
2. **Subir o App Frontend:**
   No diretório do Angular (`Atividade Backend/Aula 1/Aula1`):
   ```bash
   npm run start
   ```
3. Abra `http://localhost:4200/aluno` no seu navegador e execute os testes integrados.
