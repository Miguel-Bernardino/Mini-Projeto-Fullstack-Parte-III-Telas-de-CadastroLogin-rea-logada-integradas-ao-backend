# Sistema de Autenticação Frontend

Este documento explica como o sistema de autenticação com tokens JWT e notificações toast foi implementado no frontend.

## 📁 Estrutura de Arquivos

```
app/
  lib/
    auth.ts            # Funções de gerenciamento de tokens
    useAuth.ts         # Hook customizado para autenticação
    api.ts             # Funções para requisições autenticadas
    notifications.ts   # Funções para notificações toast
  components/
    ProtectedRoute/
      ProtectedRoute.tsx  # Componente para proteger rotas
  routes/
    Form/
      Login.tsx      # Página de login (atualizada com tokens e toasts)
      Register.tsx   # Página de registro (atualizada com tokens e toasts)
    Dashboard.tsx    # Exemplo de página protegida
```

## 🔑 Como Funciona

### 1. Login e Registro

Quando um usuário faz login ou se registra com sucesso:

```typescript
// O backend retorna um token e dados do usuário
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: "123",
    email: "user@example.com",
    username: "username"
  },
  message: "Login successful"
}
```

O token é automaticamente salvo no `localStorage` e uma notificação toast é exibida:

```typescript
import { login } from '~/lib/auth';
import { showSuccess, showError } from '~/lib/notifications';

// Salvar token e dados do usuário
login(data.token, data.user);

// Mostrar notificação de sucesso
showSuccess('Login successful!');

// Ou notificação de erro
showError('Invalid credentials');
```

### 2. Armazenamento do Token

O token é armazenado de forma segura no `localStorage` do navegador:

- **Chave do token:** `auth_token`
- **Chave dos dados do usuário:** `user_data`

### 3. Uso do Token nas Requisições

#### Método 1: Usando as funções helper de API

```typescript
import { get, post, put, del } from '~/lib/api';

// GET request autenticado
const data = await get('http://localhost:3000/api/protected-route');

// POST request autenticado
const result = await post('http://localhost:3000/api/data', { 
  name: 'example' 
});

// PUT request autenticado
const updated = await put('http://localhost:3000/api/data/123', { 
  name: 'updated' 
});

// DELETE request autenticado
const deleted = await del('http://localhost:3000/api/data/123');
```

#### Método 2: Usando authenticatedFetch

```typescript
import { authenticatedFetch } from '~/lib/api';

const response = await authenticatedFetch('http://localhost:3000/api/data', {
  method: 'POST',
  body: JSON.stringify({ name: 'example' }),
  requiresAuth: true, // padrão é true
});

const data = await response.json();
```

#### Método 3: Manualmente

```typescript
import { getAuthHeader } from '~/lib/auth';

const response = await fetch('http://localhost:3000/api/data', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    ...getAuthHeader(), // Adiciona: Authorization: Bearer <token>
  },
});
```

### 4. Hook useAuth

Use o hook `useAuth` para acessar o estado de autenticação em qualquer componente:

```typescript
import { useAuth } from '~/lib/useAuth';

function MyComponent() {
  const { user, token, authenticated, loading, logout } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!authenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <p>Welcome, {user?.username}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 5. Protegendo Rotas

Use o componente `ProtectedRoute` para proteger páginas que requerem autenticação:

```typescript
import { ProtectedRoute } from '~/components/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Rota protegida */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}
```

### 6. Logout

Para fazer logout:

```typescript
import { logout } from '~/lib/auth';
import { useNavigate } from 'react-router';

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Remove token e dados do usuário
    navigate('/login', { replace: true });
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

## 🛠️ Funções Disponíveis

### auth.ts

- `saveToken(token: string)` - Salva o token no localStorage
- `getToken()` - Recupera o token do localStorage
- `removeToken()` - Remove o token do localStorage
- `saveUser(user: User)` - Salva dados do usuário no localStorage
- `getUser()` - Recupera dados do usuário do localStorage
- `isAuthenticated()` - Verifica se o usuário está autenticado
- `login(token: string, user?: User)` - Salva token e dados do usuário
- `logout()` - Remove todas as informações de autenticação
- `getAuthHeader()` - Retorna header de autorização para requisições

### notifications.ts

- `showSuccess(message: string)` - Exibe notificação de sucesso
- `showError(message: string)` - Exibe notificação de erro
- `showInfo(message: string)` - Exibe notificação informativa
- `showWarning(message: string)` - Exibe notificação de aviso
- `showLoading(message?: string)` - Exibe notificação de carregamento
- `dismissToast(toastId: string)` - Fecha notificação específica
- `dismissAllToasts()` - Fecha todas as notificações

### api.ts

- `authenticatedFetch(url, options)` - Fetch com autenticação automática
- `get(url, requiresAuth)` - GET request
- `post(url, data, requiresAuth)` - POST request
- `put(url, data, requiresAuth)` - PUT request
- `del(url, requiresAuth)` - DELETE request

### useAuth.ts

Hook que retorna:
- `user` - Dados do usuário atual
- `token` - Token de autenticação
- `authenticated` - Status de autenticação (boolean)
- `loading` - Status de carregamento (boolean)
- `logout` - Função para fazer logout

## 🔒 Segurança

1. **Token no localStorage:** O token é armazenado no localStorage, que é seguro contra XSS se você seguir boas práticas (não use `eval()`, sanitize inputs, etc.)

2. **HTTPS:** Em produção, sempre use HTTPS para prevenir ataques man-in-the-middle

3. **Expiração do Token:** O token JWT deve ter um tempo de expiração configurado no backend

4. **Refresh Tokens:** Considere implementar refresh tokens para maior segurança

5. **Logout em 401:** O sistema automaticamente faz logout se receber um status 401 (Unauthorized)

## 📝 Exemplo Completo

```typescript
// Login com notificações
import { login } from '~/lib/auth';
import { showSuccess, showError, showLoading, dismissToast } from '~/lib/notifications';

const handleLogin = async (email: string, password: string) => {
  const loadingToast = showLoading('Logging in...');
  
  try {
    const response = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    dismissToast(loadingToast);

    if (response.ok && data.token) {
      login(data.token, data.user);
      showSuccess('Login successful!');
      
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
    } else {
      showError(data.message || 'Login failed');
    }
  } catch (error) {
    dismissToast(loadingToast);
    showError('An error occurred. Please try again.');
  }
};

// Requisição autenticada com notificações
import { get } from '~/lib/api';
import { showSuccess, showError } from '~/lib/notifications';

const fetchUserData = async () => {
  try {
    const data = await get('http://localhost:3000/api/user/profile');
    showSuccess('Profile loaded successfully!');
    console.log('User data:', data);
  } catch (error) {
    showError('Failed to load profile');
    console.error('Error fetching user data:', error);
  }
};

// Componente protegido com notificações
import { useAuth } from '~/lib/useAuth';
import { showSuccess } from '~/lib/notifications';

function Profile() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    showSuccess('Logged out successfully!');
    
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  return (
    <div>
      <h1>Profile</h1>
      <p>Email: {user?.email}</p>
      <p>Username: {user?.username}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
```

## 🎯 Formato Esperado do Backend

O backend deve retornar a seguinte estrutura nas respostas de login/registro:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id_123",
    "email": "user@example.com",
    "username": "username"
  },
  "message": "Login successful"
}
```

Para rotas protegidas, o backend deve aceitar o header:
```
Authorization: Bearer <token>
```

## 🔄 Multi-Tab Support

O sistema suporta múltiplas abas automaticamente. Quando o usuário faz logout em uma aba, todas as outras abas serão atualizadas através do evento `storage`.

## ⚠️ Notas Importantes

1. Configure a variável de ambiente `VITE_BASE_URL` para a URL do seu backend
2. O token expira de acordo com a configuração do backend
3. Em caso de erro 401, o usuário é automaticamente redirecionado para o login
4. Certifique-se de que o backend está configurado para aceitar tokens JWT
5. As notificações toast são exibidas automaticamente no canto superior direito
6. O sistema de notificações usa `react-hot-toast` - documentação: https://react-hot-toast.com/

## 🎨 Personalização das Notificações

Você pode personalizar as notificações editando o arquivo `app/root.tsx`:

```tsx
<Toaster
  position="top-right"  // Posição: top-left, top-center, top-right, etc.
  reverseOrder={false}
  toastOptions={{
    duration: 4000,  // Duração em milissegundos
    style: {
      background: '#363636',
      color: '#fff',
    },
    success: {
      duration: 3000,
      iconTheme: {
        primary: '#4ade80',
        secondary: '#fff',
      },
    },
    error: {
      duration: 4000,
      iconTheme: {
        primary: '#ef4444',
        secondary: '#fff',
      },
    },
  }}
/>
```

## 📦 Dependências

- `react-hot-toast` - Sistema de notificações toast
- `react-router` v7 - Roteamento
- `react-hook-form` - Gerenciamento de formulários
