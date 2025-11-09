# Integração de Tarefas com Backend

## 📋 Arquivos Criados

### 1. `app/lib/taskApi.ts`
Funções de API para comunicação com o backend:

- `fetchTasks()` - Buscar todas as tarefas
- `fetchTasksByStatus(status)` - Buscar tarefas filtradas (all/active/completed)
- `createTask(data)` - Criar nova tarefa
- `fetchTaskById(id)` - Buscar detalhes de uma tarefa
- `updateTask(id, updates)` - Atualizar tarefa
- `toggleTaskComplete(id, completed)` - Alternar status de completude
- `deleteTask(id)` - Deletar tarefa
- `clearCompletedTasks()` - Limpar todas as tarefas concluídas

### 2. `app/lib/useTasks.ts`
Hook customizado React que gerencia o estado das tarefas:

- Carrega tarefas automaticamente do backend
- Sincroniza mudanças com o servidor
- Gerencia loading states
- Exibe notificações de sucesso/erro
- Atualiza lista automaticamente ao mudar filtro

### 3. `app/routes/Dashboard_Backend.tsx`
Versão do Dashboard integrada com backend:

- Usa o hook `useTasks` para gerenciar estado
- Exibe loader enquanto carrega
- Mostra contador de tarefas pendentes
- Botão para limpar tarefas concluídas
- Todos os modais funcionando

## 🔌 Endpoints Esperados no Backend

### **GET** `/api/tasks`
Retorna todas as tarefas do usuário autenticado.

**Query params opcionais:**
- `?status=active` - Apenas tarefas ativas
- `?status=completed` - Apenas tarefas concluídas

**Response:**
```json
{
  "tasks": [
    {
      "id": "uuid",
      "text": "Título da tarefa",
      "description": "Descrição opcional",
      "completed": false,
      "createdAt": 1699401600000,
      "userId": "user-id"
    }
  ]
}
```

---

### **POST** `/api/tasks`
Cria uma nova tarefa.

**Body:**
```json
{
  "text": "Título da tarefa",
  "description": "Descrição opcional"
}
```

**Response:**
```json
{
  "task": {
    "id": "uuid",
    "text": "Título da tarefa",
    "description": "Descrição opcional",
    "completed": false,
    "createdAt": 1699401600000,
    "userId": "user-id"
  }
}
```

---

### **GET** `/api/tasks/:id`
Busca detalhes de uma tarefa específica.

**Response:**
```json
{
  "task": {
    "id": "uuid",
    "text": "Título da tarefa",
    "description": "Descrição opcional",
    "completed": false,
    "createdAt": 1699401600000,
    "userId": "user-id"
  }
}
```

---

### **PUT** `/api/tasks/:id`
Atualiza uma tarefa existente.

**Body (todos opcionais):**
```json
{
  "text": "Novo título",
  "description": "Nova descrição",
  "completed": true
}
```

**Response:**
```json
{
  "task": {
    "id": "uuid",
    "text": "Novo título",
    "description": "Nova descrição",
    "completed": true,
    "createdAt": 1699401600000,
    "userId": "user-id"
  }
}
```

---

### **DELETE** `/api/tasks/:id`
Deleta uma tarefa específica.

**Response:**
```json
{
  "message": "Tarefa deletada com sucesso"
}
```

---

### **DELETE** `/api/tasks/completed`
Deleta todas as tarefas concluídas do usuário.

**Response:**
```json
{
  "message": "Tarefas concluídas removidas",
  "count": 5
}
```

---

## 🚀 Como Usar

### Opção 1: Substituir Dashboard atual

Renomeie o arquivo:
```bash
# Renomear o Dashboard atual para backup
mv app/routes/Dashboard.tsx app/routes/Dashboard_LocalStorage.tsx

# Renomear o Dashboard com backend
mv app/routes/Dashboard_Backend.tsx app/routes/Dashboard.tsx
```

### Opção 2: Testar em paralelo

Adicione uma nova rota em `app/routes.ts`:
```typescript
import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  // ... outras rotas
  route("/dashboard", "./routes/Dashboard.tsx"),
  route("/dashboard-backend", "./routes/Dashboard_Backend.tsx"),
] satisfies RouteConfig;
```

---

## 🔐 Autenticação

O sistema já está configurado para usar autenticação:

- Todas as requisições usam `authenticatedFetch()` de `app/lib/api.ts`
- Token JWT é enviado automaticamente no header `Authorization`
- Se token expirar (401), usuário é deslogado automaticamente
- Notificações de erro são exibidas via toast

---

## 📝 Ajustes no Backend

### Campo `text` vs `title`

O frontend usa `text` para o título da tarefa. Se seu backend usa `title`, ajuste em:

**`app/lib/taskApi.ts`:**
```typescript
// Mudar de:
text: string;

// Para:
title: string;
```

**E nas funções de criar/atualizar:**
```typescript
// Mudar de:
{ text: "..." }

// Para:
{ title: "..." }
```

### Timestamps

O frontend espera `createdAt` como número (timestamp Unix em ms). Se seu backend retorna string ISO:

**`app/lib/useTasks.ts`:**
```typescript
// Adicionar conversão:
const fetchedTasks = await fetchTasksByStatus(filter);
const normalizedTasks = fetchedTasks.map(t => ({
  ...t,
  createdAt: typeof t.createdAt === 'string' 
    ? new Date(t.createdAt).getTime() 
    : t.createdAt
}));
setTasks(normalizedTasks);
```

---

## ✨ Funcionalidades

### ✅ Já Implementadas:
- CRUD completo de tarefas
- Filtros server-side (all/active/completed)
- Toggle de completude
- Deletar individual
- Deletar todas concluídas
- Loading states
- Tratamento de erros
- Notificações toast
- Auto-refresh ao mudar filtro

### 🎯 Opcional (melhorias futuras):
- Paginação para muitas tarefas
- Busca/pesquisa de tarefas
- Ordenação customizada
- Sincronização em tempo real (WebSockets)
- Modo offline com sync posterior

---

## 🐛 Debug

### Verificar se o backend está respondendo:

**Console do navegador:**
```javascript
// Testar endpoint de tarefas
fetch('http://localhost:3000/api/tasks', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
  .then(r => r.json())
  .then(console.log);
```

### Logs úteis:

Todos os erros são logados no console com `console.error()`. Verifique:
- Network tab do DevTools
- Console logs
- Response bodies dos erros

---

## 📦 Estrutura de Pastas

```
app/
├── lib/
│   ├── taskApi.ts          # Funções de API
│   ├── useTasks.ts         # Hook customizado
│   ├── api.ts              # Helper de fetch autenticado (já existe)
│   └── notifications.ts    # Toast helpers (já existe)
├── routes/
│   ├── Dashboard.tsx               # Dashboard com localStorage (atual)
│   └── Dashboard_Backend.tsx       # Dashboard com backend (novo)
└── components/
    └── TaskModal/          # Todos os modais (já existem)
```

---

## 🎨 Compatibilidade

✅ Mantém todos os modais existentes
✅ Mantém todo o CSS/styling
✅ Mantém responsividade mobile/tablet
✅ Mantém notificações toast
✅ Mantém sistema de autenticação

🔄 Muda apenas:
- localStorage → Backend API
- Estado local → Estado sincronizado com servidor
- Filtros client-side → Filtros server-side

---

## 🚦 Próximos Passos

1. **Implementar endpoints no backend** conforme documentação acima
2. **Testar endpoints** com Postman/Insomnia
3. **Ajustar URL base** em `taskApi.ts` se necessário
4. **Substituir ou criar rota** para Dashboard com backend
5. **Testar todas as funcionalidades** no navegador
6. **Ajustar tipos/campos** conforme retorno real do backend

---

Qualquer dúvida sobre a integração, é só avisar! 🚀
