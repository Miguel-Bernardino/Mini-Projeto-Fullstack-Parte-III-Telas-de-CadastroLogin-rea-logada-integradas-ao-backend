import { useState } from 'react';
import Modal from '../Modal/Modal';
import styles from '../../styles/TaskModal/TaskModal.module.css';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ 
  isOpen, 
  onClose, 
  currentFilter, 
  onFilterChange,
  searchQuery,
  onSearchChange 
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);
  
  const handleFilterClick = (filter: 'all' | 'active' | 'completed') => {
    onFilterChange(filter);
  };

  const handleApply = () => {
    onSearchChange(localSearch);
    onClose();
  };

  const handleClear = () => {
    setLocalSearch('');
    onSearchChange('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filtrar e Buscar Tarefas">
      <div className={styles.filterContainer}>
        
        {/* Campo de busca */}
        <div className={styles.searchSection}>
          <label className={styles.searchLabel}>
            Buscar por título ou ID
          </label>
          <div className={styles.searchInputGroup}>
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Digite o título ou ID da tarefa..."
              className={styles.searchInput}
            />
            {localSearch && (
              <button
                onClick={handleClear}
                className={styles.searchClearButton}
                title="Limpar busca"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={styles.searchClearIcon}>
                  <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Divisor */}
        <div className={styles.filterDivider}></div>

        {/* Filtros de status */}
        <div className={styles.filterLabel}>Filtrar por status</div>
        
        <button
          className={`${styles.filterOption} ${currentFilter === 'all' ? styles.filterActive : ''}`}
          onClick={() => handleFilterClick('all')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.filterIcon}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <div>
            <h3 className={styles.filterTitle}>Todas</h3>
            <p className={styles.filterDescription}>Mostrar todas as tarefas</p>
          </div>
        </button>

        <button
          className={`${styles.filterOption} ${currentFilter === 'active' ? styles.filterActive : ''}`}
          onClick={() => handleFilterClick('active')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.filterIcon}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <div>
            <h3 className={styles.filterTitle}>Ativas</h3>
            <p className={styles.filterDescription}>Mostrar apenas tarefas pendentes</p>
          </div>
        </button>

        <button
          className={`${styles.filterOption} ${currentFilter === 'completed' ? styles.filterActive : ''}`}
          onClick={() => handleFilterClick('completed')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.filterIcon}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
          </svg>
          <div>
            <h3 className={styles.filterTitle}>Concluídas</h3>
            <p className={styles.filterDescription}>Mostrar apenas tarefas concluídas</p>
          </div>
        </button>

        {/* Botões de ação */}
        <div className={styles.buttonGroup}>
          <button onClick={onClose} className={styles.cancelButton}>
            Cancelar
          </button>
          <button onClick={handleApply} className={styles.submitButton}>
            Aplicar Filtros
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default FilterModal;