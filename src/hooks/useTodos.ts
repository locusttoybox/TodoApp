import { useState, useEffect, useCallback } from 'react';
import { ToDo, FilterType } from '../types';
import { saveTodos, loadTodos } from '../utils/storage';

export const useTodos = () => {
  const [todos, setTodos] = useState<ToDo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Load todos from storage on component mount
  useEffect(() => {
    const initializeTodos = async () => {
      try {
        const savedTodos = await loadTodos();
        setTodos(savedTodos);
      } catch (error) {
        console.error('Error loading todos', error);
      } finally {
        setLoading(false);
      }
    };

    initializeTodos();
  }, []);

  // Save todos whenever the todos array changes
  useEffect(() => {
    if (!loading) {
      saveTodos(todos).catch(error => {
        console.error('Error saving todos', error);
      });
    }
  }, [todos, loading]);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo,
      ),
    );
  }, []);

  const addTodo = useCallback((text: string) => {
    const newTodo: ToDo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTodos(prevTodos => [newTodo, ...prevTodos]);
  }, []);

  const updateTodo = useCallback((id: string, text: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, text: text.trim(), updatedAt: new Date() }
          : todo,
      ),
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);

  // Filter and search todos
  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && todo.completed) ||
      (filter === 'active' && !todo.completed);

    const matchesSearch =
      searchQuery === '' ||
      todo.text.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return {
    todos: filteredTodos,
    allTodos: todos,
    filter,
    searchQuery,
    loading,
    setFilter,
    setSearchQuery,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
  };
};
