import { useState, useEffect } from 'react';
import Modal from '../Modal/Modal';
import styles from '../../styles/TaskModal/TaskModal.module.css';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: {
    _id: string;
    title: string;
    description?: string;
    completed: boolean;

  } | null;
  onEdit: (id: string, completed: boolean, title: string, description: string) => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, task, onEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setCompleted(task.completed);
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task && title.trim()) {
      onEdit(task._id, completed, title.trim(), description.trim());
      onClose();
    }
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    onClose();
  };

  if (!task) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Editar Tarefa">
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="edit-title" className={styles.label}>
            Título *
          </label>
          <input
            type="text"
            id="edit-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.input}
            placeholder="Digite o título da tarefa"
            autoFocus
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="edit-description" className={styles.label}>
            Descrição
          </label>
          <textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
            placeholder="Digite a descrição da tarefa (opcional)"
            rows={4}
          />
        </div>

        <div className={styles.buttonGroup}>
          <button type="button" onClick={handleClose} className={styles.cancelButton}>
            Cancelar
          </button>
          <button type="submit" className={styles.submitButton}>
            Salvar Alterações
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditTaskModal;
