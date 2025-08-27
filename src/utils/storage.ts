import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToDo } from '../types';

const TODOS_STORAGE_KEY = '@MyApp:todos';

export const saveTodos = async (todos: ToDo[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(TODOS_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving todos to storage', error);
    throw error;
  }
};

export const loadTodos = async (): Promise<ToDo[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(TODOS_STORAGE_KEY);
    return jsonValue != null ? (JSON.parse(jsonValue) as ToDo[]) : [];
  } catch (error) {
    console.error('Error loading todos from storage', error);
    return [];
  }
};

export const clearTodos = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TODOS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing todos from storage', error);
    throw error;
  }
};
