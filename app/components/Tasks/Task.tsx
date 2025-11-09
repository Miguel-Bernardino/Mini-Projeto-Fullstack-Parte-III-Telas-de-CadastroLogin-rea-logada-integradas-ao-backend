import type { TaskProps } from "./Task_types";
import styles from '../../styles/Task/Task.module.css';

const Task: React.FC<TaskProps> = ({ 
  id, 
  title, 
  description, 
  completed, 
  onView, 
  onEdit, 
  onDelete,
  onToggle
}) => {

  return (
    
    <div className={styles["task-main"]}> 
        
        {/* Checkbox para marcar como completa */}
        <button 
          className={styles["task-checkbox"]}
          onClick={() => onToggle(id)}
          title={completed ? "Marcar como pendente" : "Marcar como concluída"}
        >
          {completed ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={styles["svg"]}>
              <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles["svg"]}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          )}
        </button>

        <h3 className={`${styles["task-title"]} ${completed ? styles["task-completed"] : ''}`}>{title}</h3>

        <ul className={styles["task-buttons"]}>

            <li className={styles["task-button-li"]}>
                {/* Ver Informacoes */}
                <button 
                  className={styles["task-view-button"]}
                  onClick={() => onView(id)}
                  title="Ver detalhes"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles["svg"]}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                </button>
            </li>

            <li className={styles["task-button-li"]}>
                {/* Editar Tarefa */}
                <button 
                  className={styles["task-edit-button"]}
                  onClick={() => onEdit(id)}
                  title="Editar tarefa"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles["svg"]}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                </button>
            </li>

            <li className={styles["task-button-li"]}>
                {/* Deletar Tarefa */}
                <button 
                  className={styles["task-delete-button"]}
                  onClick={() => onDelete(id)}
                  title="Excluir tarefa"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles["svg"]}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                </button>
            </li>

        </ul>

    </div>
  )
}

export default Task;
