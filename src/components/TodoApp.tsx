'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { Todo, SortBy } from '@/types/todo';

const STORAGE_KEY = 'todos';

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editText, setEditText] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading todos:', e);
      }
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos, isClient]);

  const addTodo = () => {
    if (!newTodoText.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: newTodoText.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    setTodos([newTodo, ...todos]);
    setNewTodoText('');
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const openEditDialog = (todo: Todo) => {
    setEditingTodo(todo);
    setEditText(todo.text);
  };

  const closeEditDialog = () => {
    setEditingTodo(null);
    setEditText('');
  };

  const saveEdit = () => {
    if (!editText.trim() || !editingTodo) return;

    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id ? { ...todo, text: editText.trim() } : todo
      )
    );
    closeEditDialog();
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = todos.filter((todo) =>
        todo.text.toLowerCase().includes(query)
      );
    }

    const sorted = [...filtered];
    if (sortBy === 'date') {
      sorted.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortBy === 'status') {
      sorted.sort((a, b) => {
        if (a.completed === b.completed) return b.createdAt - a.createdAt;
        return a.completed ? 1 : -1;
      });
    }

    return sorted;
  }, [todos, searchQuery, sortBy]);

  const completedCount = todos.filter((t) => t.completed).length;

  if (!isClient) {
    return null;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 4 }}>
          Liste de Tâches
        </Typography>

        <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="Nouvelle tâche"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            variant="outlined"
          />
          <Button
            variant="contained"
            onClick={addTodo}
            startIcon={<AddIcon />}
            sx={{ minWidth: 120 }}
          >
            Ajouter
          </Button>
        </Box>

        <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField
            fullWidth
            placeholder="Rechercher une tâche..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Trier par</InputLabel>
            <Select
              value={sortBy}
              label="Trier par"
              onChange={(e) => setSortBy(e.target.value as SortBy)}
            >
              <MenuItem value="date">Date d'ajout</MenuItem>
              <MenuItem value="status">Statut</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            {todos.length} tâche(s) au total • {completedCount} terminée(s)
          </Typography>
          {completedCount > 0 && (
            <Button
              size="small"
              color="error"
              onClick={clearCompleted}
            >
              Effacer les tâches terminées
            </Button>
          )}
        </Box>

        <List>
          {filteredAndSortedTodos.length === 0 ? (
            <Typography variant="body1" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
              {searchQuery ? 'Aucune tâche trouvée' : 'Aucune tâche pour le moment'}
            </Typography>
          ) : (
            filteredAndSortedTodos.map((todo) => (
              <ListItem
                key={todo.id}
                sx={{
                  bgcolor: 'background.paper',
                  mb: 1,
                  borderRadius: 1,
                  border: 1,
                  borderColor: 'divider',
                }}
                secondaryAction={
                  <Box>
                    <IconButton
                      edge="end"
                      onClick={() => openEditDialog(todo)}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton edge="end" onClick={() => deleteTodo(todo.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                }
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  sx={{ mr: 2 }}
                />
                <ListItemText
                  primary={todo.text}
                  secondary={
                    <Box component="span">
                      {new Date(todo.createdAt).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                      {' • '}
                      <Box
                        component="span"
                        sx={{
                          color: todo.completed ? 'success.main' : 'warning.main',
                          fontWeight: 'medium',
                        }}
                      >
                        {todo.completed ? 'Terminée' : 'En cours'}
                      </Box>
                    </Box>
                  }
                  sx={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    opacity: todo.completed ? 0.6 : 1,
                  }}
                />
              </ListItem>
            ))
          )}
        </List>
      </Paper>

      <Dialog open={!!editingTodo} onClose={closeEditDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Modifier la tâche</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
            margin="dense"
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog}>Annuler</Button>
          <Button onClick={saveEdit} variant="contained">
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
