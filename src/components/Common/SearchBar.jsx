import { Search, X } from 'lucide-react';
import styles from './SearchBar.module.css';
import { useProject } from '../../context/ProjectContext';

export default function SearchBar() {
  const { state, dispatch } = useProject();
  
  return (
    <div className={styles.searchBar}>
      <Search size={18} className={styles.searchIcon} />
      <input
        type="text"
        placeholder="Search tasks..."
        value={state.searchQuery}
        onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
        className={styles.input}
      />
      {state.searchQuery && (
        <button
          className={styles.clearButton}
          onClick={() => dispatch({ type: 'SET_SEARCH_QUERY', payload: '' })}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

