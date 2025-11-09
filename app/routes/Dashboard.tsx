import { useState } from 'react';
import { useAuth } from '~/lib/useAuth';
import { useTasks } from '~/lib/useTasks';
import type { Route } from "../+types/root";
import MainStyles from '../styles/MainStyle.module.css'
import styles from '../styles/Dashboard/Dashboard.module.css';
import Task from '~/components/Tasks/Task';
import AddTaskModal from '~/components/TaskModal/AddTaskModal';
import FilterModal from '~/components/TaskModal/FilterModal';
import TaskDetailsModal from '~/components/TaskModal/TaskDetailsModal';
import EditTaskModal from '~/components/TaskModal/EditTaskModal';
import DeleteConfirmModal from '~/components/TaskModal/DeleteConfirmModal';
import Loader from '~/components/Loader/Loader';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - My App" },
    { name: "description", content: "User Dashboard" },
  ];
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  // Hook customizado para gerenciar tarefas com backend
  const {
    tasks,
    loading,
    filter,
    searchQuery,
    remainingCount,
    addTask,
    editTask,
    toggleTask,
    removeTask,
    changeFilter,
    updateSearch,
    refreshTasks,
  } = useTasks();

  // Logout handler
  const handleLogout = () => {
    logout();
    if (typeof window !== "undefined") {
      window.location.href = '/';
    }
  };

  type Todo = {
    _id: string;
    title: string;
    description?: string;
    completed: boolean;
    createdAt: number;
    userId?: string;
  };

  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Todo | null>(null);

  // Modal handlers
  const handleViewTask = (id: string) => {
    const task = tasks.find(t => t._id === id);
    if (task) {
      setSelectedTask(task);
      setIsDetailsModalOpen(true);
    }
  };

  const handleEditTask = (id: string) => {
    const task = tasks.find(t => t._id === id);
    if (task) {
      setSelectedTask(task);
      setIsEditModalOpen(true);
    }
  };

  const handleDeleteTask = (id: string) => {
    const task = tasks.find(t => t._id === id);
    if (task) {
      setSelectedTask(task);
      setIsDeleteModalOpen(true);
    }
  };

  const confirmDelete = async () => {
    if (selectedTask) {
      await removeTask(selectedTask._id);
      setSelectedTask(null);
      // Recarrega as tarefas do backend para garantir atualização
      await refreshTasks();
    }
  };

  const handleFilterChange = (newFilter: 'all' | 'active' | 'completed') => {
    changeFilter(newFilter);
  };

  return (
    <div 
      className='min-w-full min-h-fit flex justify-center items-center'>
      <div 
        id={MainStyles["container"]} 
        className=' w-full h-fit bg-contain rounded-[8%] bg-white shadow-xl'
      >
        <div className="flex justify-between items-center mb-6">

          <h1 className={`${styles["dashboard-title"]} font-bold text-black`}>Dashboard</h1>
          <div className={styles["header-buttons"]}>
            {user && (
              <div className={styles["logged-user-button"]}>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className={styles["add-button"]}
                  title="Adicionar tarefa"
                  disabled={loading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles["svg"]}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>

                </button>            

                <button
                  onClick={() => setIsFilterModalOpen(true)}
                  className={styles["filter-button"]}
                  title="Filtrar tarefas"
                  disabled={loading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles["svg"]}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                  </svg>
                </button>
              </div>
            )}

            <button
              onClick={handleLogout}
              className={styles["logout-button"]}
              title="Sair"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles["svg"]}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
              </svg>
            </button>
          </div>
        </div>

        {user && (
          <div className="w-full space-y-6">
            
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader />
              </div>
            ) : (
              <>
                {/* Info bar */}
                <div className="flex justify-between items-center text-sm text-gray-600 px-2">
                  <div className="flex items-center gap-3">
                    <span>{remainingCount} tarefa{remainingCount !== 1 ? 's' : ''} pendente{remainingCount !== 1 ? 's' : ''}</span>
                    {searchQuery && (
                      <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
                        </svg>
                        <span>Busca: "{searchQuery}"</span>
                        <button
                          onClick={() => updateSearch('')}
                          className="hover:text-purple-900"
                          title="Limpar busca"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Todo List */}
                <section className=''>
                  
                  <ul className={`w-full items-center justify-center ${styles["task-list"]}`}>
                    {tasks.map((todo) => (
                      <li key={todo._id}>
                        <Task 
                          id={todo._id}
                          title={todo.title}
                          description={todo.description}
                          completed={todo.completed}
                          onView={handleViewTask}
                          onEdit={handleEditTask}
                          onDelete={handleDeleteTask}
                          onToggle={toggleTask}
                        />
                      </li>
                    ))}
                    {tasks.length === 0 && (
                      <li className="text-center py-8 text-gray-500">
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl px-4">
                          {searchQuery && 'Nenhuma tarefa encontrada com a busca atual.'}
                          {!searchQuery && filter === 'all' && 'Nenhuma tarefa adicionada.'}
                          {!searchQuery && filter === 'active' && 'Nenhuma tarefa ativa.'}
                          {!searchQuery && filter === 'completed' && 'Nenhuma tarefa concluída.'}
                        </p>
                      </li>
                    )}
                  </ul>

                </section>
              </>
            )}
          </div>
        )}

        {/* Modals */}
        <AddTaskModal 
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={addTask}
        />
        
        <FilterModal 
          isOpen={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          currentFilter={filter}
          onFilterChange={handleFilterChange}
          searchQuery={searchQuery}
          onSearchChange={updateSearch}
        />
        
        <TaskDetailsModal 
          isOpen={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedTask(null);
          }}
          task={selectedTask}
        />
        
        <EditTaskModal 
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedTask(null);
          }}
          task={selectedTask}
          onEdit={editTask}
        />
        
        <DeleteConfirmModal 
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setSelectedTask(null);
          }}
          taskTitle={selectedTask?.title || ''}
          onConfirm={confirmDelete}
        />

        {!user && (
          <div className={styles["loggout-user-main"]}>
            <p className="text-[100%] text-yellow-800">
              User information not available. Please try logging in again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
