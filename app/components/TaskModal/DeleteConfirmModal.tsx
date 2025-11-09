import Modal from '../Modal/Modal';
import styles from '../../styles/TaskModal/TaskModal.module.css';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskTitle: string;
  onConfirm: () => void;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ isOpen, onClose, taskTitle, onConfirm }) => {
  
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Exclusão">
      <div className={styles.deleteContainer}>
        <div className={styles.deleteIcon}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>
        
        <p className={styles.deleteMessage}>
          Tem certeza que deseja excluir a tarefa <strong>"{taskTitle}"</strong>?
        </p>
        
        <p className={styles.deleteWarning}>
          Esta ação não pode ser desfeita.
        </p>

        <div className={styles.buttonGroup}>
          <button type="button" onClick={onClose} className={styles.cancelButton}>
            Cancelar
          </button>
          <button type="button" onClick={handleConfirm} className={styles.deleteButton}>
            Excluir Tarefa
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
