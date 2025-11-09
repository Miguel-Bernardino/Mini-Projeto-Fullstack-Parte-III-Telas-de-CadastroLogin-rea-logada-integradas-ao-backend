import { useState, useEffect, useCallback } from 'react';
import { 
  fetchTasksByStatus,
  fetchTasksWithFilters,
  createTask, 
  updateTask, 
  deleteTask, 
  toggleTaskComplete,
  clearCompletedTasks,
  type Task,
  type CreateTaskDTO,
  type UpdateTaskDTO,
  type TaskFilters
} from './taskApi';
import { showError, showSuccess } from './notifications';
import { useAuth } from './useAuth';

export function useTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Carregar tarefas do backend com filtros
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      let fetchedTasks: Task[];
      
      // Se houver busca, usar fetchTasksWithFilters
      if (searchQuery.trim()) {
        const filters: TaskFilters = {
          title: searchQuery.trim(),
        };
        
        // Adicionar filtro de completed se não for 'all'
        if (filter === 'active') {
          filters.completed = false;
        } else if (filter === 'completed') {
          filters.completed = true;
        }
        
        fetchedTasks = await fetchTasksWithFilters(filters);
      } else {
        // Sem busca, usar o método antigo por status
        fetchedTasks = await fetchTasksByStatus(filter);
      }
      
      setTasks(fetchedTasks);
    } catch (error) {
      // Não mostra erro se simplesmente não encontrou tarefas
      // As funções de API já tratam isso retornando array vazio
      console.error('Erro ao carregar tarefas:', error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [filter, searchQuery]);

  // Carregar tarefas quando o componente montar ou o filtro mudar
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Adicionar nova tarefa
  const addTask = async (title: string, description: string) => {
    try {
      const taskData: CreateTaskDTO = {
        title: title,
        description: description || undefined,
        userId: user?.user?.id || user?.user?.email || 'anonymous',
      };

      const newTask = await createTask(taskData);
      
      // Adicionar a nova tarefa ao estado local
      setTasks((prev) => [newTask, ...prev]);
      showSuccess('Tarefa adicionada com sucesso!');
      
      return newTask;
    } catch (error) {
      showError('Erro ao adicionar tarefa. Tente novamente.');
      console.error('Erro ao adicionar tarefa:', error);
      throw error;
    }
  };

  // Editar tarefa existente
  const editTask = async (id: string, completed: boolean, title: string, description: string = "") => {
    try {
      const updates: UpdateTaskDTO = {
        title: title,
        description: description || "",
        completed: completed,
        userId: user?.user?.id || user?.user?.email || 'anonymous',
      };

      const updatedTask = await updateTask(id, updates);
      
  // Atualizar a tarefa no estado local
  setTasks((prev) => prev.map(t => t._id === id ? updatedTask : t));
      showSuccess('Tarefa atualizada com sucesso!');
      
      return updatedTask;
    } catch (error) {
      showError('Erro ao atualizar tarefa. Tente novamente.');
      console.error('Erro ao atualizar tarefa:', error);
      throw error;
    }
  };

  // Alternar status de completude
  const toggleTask = async (id: string) => {
    try {
      // Encontrar a tarefa atual
        const task = tasks.find(t => t._id === id);
      if (!task) return;

      const updatedTask = await toggleTaskComplete(id, !task.completed);
      
        // Atualizar a tarefa no estado local
        setTasks((prev) => prev.map(t => t._id === id ? updatedTask : t));
            
            // Se o filtro atual não incluir a tarefa atualizada, removê-la da lista
            if (filter === 'active' && updatedTask.completed) {
                setTasks((prev) => prev.filter(t => t._id !== id));
            } else if (filter === 'completed' && !updatedTask.completed) {
                setTasks((prev) => prev.filter(t => t._id !== id));
            }
            } catch (error) {
            showError('Erro ao atualizar tarefa. Tente novamente.');
            console.error('Erro ao alternar tarefa:', error);
            throw error;
    }
  };

  // Remover tarefa
  const removeTask = async (id: string) => {
    try {
      await deleteTask(id);
      
      // Remover a tarefa do estado local
      setTasks((prev) => prev.filter(t => t._id !== id));
      showSuccess('Tarefa removida com sucesso!');

      // Recarregar da API para garantir consistência com o backend
      await loadTasks();
    } catch (error) {
      showError('Erro ao remover tarefa. Tente novamente.');
      console.error('Erro ao remover tarefa:', error);
      throw error;
    }
  };

  // Limpar tarefas concluídas
  const clearCompleted = async () => {
    try {
      await clearCompletedTasks();
      
      // Remover tarefas concluídas do estado local
      setTasks((prev) => prev.filter(t => !t.completed));
      showSuccess('Tarefas concluídas removidas!');

      // Recarregar da API para refletir contagens e filtros server-side
      await loadTasks();
    } catch (error) {
      showError('Erro ao limpar tarefas concluídas. Tente novamente.');
      console.error('Erro ao limpar tarefas concluídas:', error);
      throw error;
    }
  };

  // Atualizar filtro
  const changeFilter = (newFilter: 'all' | 'active' | 'completed') => {
    setFilter(newFilter);
  };

  // Atualizar busca
  const updateSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Contar tarefas ativas
  const remainingCount = tasks.filter(t => !t.completed).length;

  return {
    tasks,
    loading,
    filter,
    searchQuery,
    remainingCount,
    addTask,
    editTask,
    toggleTask,
    removeTask,
    clearCompleted,
    changeFilter,
    updateSearch,
    refreshTasks: loadTasks,
  };
}
