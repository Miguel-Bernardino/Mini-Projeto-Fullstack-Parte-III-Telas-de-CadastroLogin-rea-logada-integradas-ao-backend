import Modal from '../Modal/Modal';
import styles from '../../styles/TaskModal/TaskModal.module.css';

interface TaskDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: {
    _id: string;
    title: string;
    description?: string;
    completed: boolean;
    createdAt: number;
  } | null;
}

const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({ isOpen, onClose, task }) => {
  if (!task) return null;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalhes da Tarefa">
      <div className={styles.detailsContainer}>
        <div className={styles.detailSection}>
          <h3 className={styles.detailLabel}>Título</h3>
          <p className={styles.detailValue}>{task.title}</p>
        </div>

        {task.description && (
          <div className={styles.detailSection}>
            <h3 className={styles.detailLabel}>Descrição</h3>
            <p className={styles.detailValue}>{task.description}</p>
          </div>
        )}

        <div className={styles.detailSection}>
          <h3 className={styles.detailLabel}>Status</h3>
          <div className={`${styles.statusBadge} ${task.completed ? styles.statusCompleted : styles.statusActive}`}>
            {task.completed ? 'Concluída' : 'Ativa'}
          </div>
        </div>

        <div className={styles.detailSection}>
          <h3 className={styles.detailLabel}>Criada em</h3>
          <p className={styles.detailValue}>{formatDate(task.createdAt)}</p>
        </div>
      </div>
    </Modal>
  );
};

export default TaskDetailsModal;
