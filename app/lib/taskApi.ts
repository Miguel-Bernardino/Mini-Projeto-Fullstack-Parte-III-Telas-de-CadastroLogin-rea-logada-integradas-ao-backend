import { authenticatedFetch } from './api';

const BASEURL = import.meta.env.VITE_BASE_URL ?? (typeof window !== "undefined" ? window.location.origin : "http://localhost");

export interface Task {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  userId?: string;
}

export interface CreateTaskDTO {
  title: string;
  description?: string;
  userId?: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  completed?: boolean;
  userId?: string;
}

export interface TaskFilters {
  title?: string;
  description?: string;
  completed?: boolean;
  userId?: string;
}

/**
 * Buscar todas as tarefas do usuário autenticado
 * O backend já retorna apenas as tarefas do usuário logado
 */
export async function fetchTasks(): Promise<Task[]> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Erro ao buscar tarefas');
    }

    const data = await response.json();
    return data.tasks || [];
  } catch (error) {
    console.error('Erro ao buscar tarefas:', error);
    throw error;
  }
}

/**
 * Buscar tarefas filtradas por status
 * @param status - 'all', 'active' ou 'completed'
 * O backend já faz a filtragem, não precisa filtrar no front
 */
export async function fetchTasksByStatus(status: 'all' | 'active' | 'completed'): Promise<Task[]> {
    const filter = [['active', false], ['all', undefined], ['completed', true]];
    try {
    const endpoint = status === 'all' 
      ? `${BASEURL}/api/tasks`
      : `${BASEURL}/api/tasks?completed=${filter.find(f => f[0] === status)?.[1]}`;

    const response = await authenticatedFetch(endpoint, {
      method: 'GET',
    });
    
    if (!response.ok) {
      // Se não encontrou tarefas, retorna array vazio em vez de erro
      if (response.status === 404) {
        return [];
      }
      throw new Error('Erro ao buscar tarefas');
    }

    const data = await response.json();
    return data.tasks || [];
  } catch (error) {
    console.error('Erro ao buscar tarefas:', error);
    // Retorna array vazio em caso de erro de busca
    return [];
  }
}

/**
 * Buscar tarefas com filtros dinâmicos
 * @param filters - Objeto com filtros opcionais (title, description, completed, userId)
 * Monta a URL com query parameters baseado nos filtros fornecidos
 */
export async function fetchTasksWithFilters(filters?: TaskFilters): Promise<Task[]> {
  try {
    let endpoint = `${BASEURL}/api/tasks`;
    
    // Construir query parameters se houver filtros
    if (filters) {
      const params = new URLSearchParams();
      
      if (filters.title !== undefined && filters.title !== '') {
        params.append('title', filters.title);
      }
      if (filters.description !== undefined && filters.description !== '') {
        params.append('description', filters.description);
      }
      if (filters.completed !== undefined) {
        params.append('completed', String(filters.completed));
      }
      if (filters.userId !== undefined && filters.userId !== '') {
        params.append('userId', filters.userId);
      }
      
      const queryString = params.toString();
      if (queryString) {
        endpoint += `?${queryString}`;
      }
    }

    const response = await authenticatedFetch(endpoint, {
      method: 'GET',
    });
    
    if (!response.ok) {
      // Se não encontrou tarefas, retorna array vazio em vez de erro
      if (response.status === 404) {
        return [];
      }
      throw new Error('Erro ao buscar tarefas');
    }

    const data = await response.json();
    return data.tasks || [];
  } catch (error) {
    console.error('Erro ao buscar tarefas com filtros:', error);
    // Retorna array vazio em caso de erro de busca
    return [];
  }
}

/**
 * Criar uma nova tarefa
 */
export async function createTask(taskData: CreateTaskDTO): Promise<Task> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao criar tarefa');
    }

    const data = await response.json();
    return data.task;
  } catch (error) {
    console.error('Erro ao criar tarefa:', error);
    throw error;
  }
}

/**
 * Buscar detalhes de uma tarefa específica
 */
export async function fetchTaskById(taskId: string): Promise<Task> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks/${taskId}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Erro ao buscar tarefa');
    }

    const data = await response.json();
    return data.task;
  } catch (error) {
    console.error('Erro ao buscar tarefa:', error);
    throw error;
  }
}

/**
 * Atualizar uma tarefa existente
 */
export async function updateTask(taskId: string, updates: UpdateTaskDTO): Promise<Task> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao atualizar tarefa');
    }

    const data = await response.json();
    return data.task;
  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error);
    throw error;
  }
}

export async function updatePartialTask(taskId: string, updates: UpdateTaskDTO): Promise<Task> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao atualizar tarefa');
    }

    const data = await response.json();
    return data.task;
  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error);
    throw error;
  }
}

/**
 * Alternar status de completude de uma tarefa
 */
export async function toggleTaskComplete(taskId: string, completed: boolean): Promise<Task> {
  return updatePartialTask(taskId, { completed });
}

/**
 * Deletar uma tarefa
 */
export async function deleteTask(taskId: string): Promise<void> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks/${taskId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao deletar tarefa');
    }
  } catch (error) {
    console.error('Erro ao deletar tarefa:', error);
    throw error;
  }
}

/**
 * Deletar todas as tarefas concluídas
 */
export async function clearCompletedTasks(): Promise<void> {
  try {
    const response = await authenticatedFetch(`${BASEURL}/api/tasks`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao limpar tarefas concluídas');
    }
  } catch (error) {
    console.error('Erro ao limpar tarefas concluídas:', error);
    throw error;
  }
}
