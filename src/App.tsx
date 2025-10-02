import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';
const USER_ID = 'user-123'; // Mock user ID for auth header

// Types
interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// API functions
const todoApi = {
  getTodos: async (search?: string): Promise<Todo[]> => {
    const params = search ? { search } : {};
    const response = await axios.get(`${API_URL}/todos`, { 
      params,
      headers: { 'x-user-id': USER_ID }
    });
    return response.data;
  },

  createTodo: async (title: string): Promise<Todo> => {
    const response = await axios.post(`${API_URL}/todos`, { title }, {
      headers: { 'x-user-id': USER_ID }
    });
    return response.data;
  },

  toggleTodo: async (id: string): Promise<Todo> => {
    const response = await axios.patch(`${API_URL}/todos/${id}`, {}, {
      headers: { 'x-user-id': USER_ID }
    });
    return response.data;
  }
};

function App() {
  const [newTodo, setNewTodo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  // Queries
  const { data: todos = [], isLoading, error } = useQuery(
    ['todos', searchTerm],
    () => todoApi.getTodos(searchTerm || undefined),
    {
      refetchOnWindowFocus: false,
    }
  );

  // Mutations
  const createTodoMutation = useMutation(todoApi.createTodo, {
    onSuccess: () => {
      queryClient.invalidateQueries('todos');
      setNewTodo('');
    }
  });

  const toggleTodoMutation = useMutation(todoApi.toggleTodo, {
    onSuccess: () => {
      queryClient.invalidateQueries('todos');
    }
  });

  // Handlers
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      createTodoMutation.mutate(newTodo.trim());
    }
  };

  const handleToggleTodo = (id: string) => {
    toggleTodoMutation.mutate(id);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  // Filter todos on client side as well (for better UX)
  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="header">
        <h1>GoodEva Todo App</h1>
        <p>NestJS Backend + React Frontend</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleAddTodo}>
          <div className="form-row">
            <input
              type="text"
              className="input"
              placeholder="Add new todo..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              disabled={createTodoMutation.isLoading}
            />
            <button 
              type="submit" 
              className="button"
              disabled={createTodoMutation.isLoading || !newTodo.trim()}
            >
              {createTodoMutation.isLoading ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>

        <form onSubmit={handleSearch}>
          <div className="form-row">
            <input
              type="text"
              className="input"
              placeholder="Search todos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </form>
      </div>

      <div className="todo-list">
        {isLoading && (
          <div className="loading">Loading todos...</div>
        )}

        {error ? (
          <div className="error">
            Error loading todos: {(error as Error)?.message || 'Unknown error'}
          </div>
        ) : null}

        {!isLoading && !error && filteredTodos.length === 0 && (
          <div className="empty">
            {searchTerm ? 'No todos found matching your search.' : 'No todos yet. Add one above!'}
          </div>
        )}

        {!isLoading && !error && filteredTodos.map((todo, index) => (
          <div key={todo.id} className="todo-item">
            <div className="todo-number">#{index + 1}</div>
            <div className={`todo-title ${todo.completed ? 'completed' : ''}`}>
              {todo.title}
            </div>
            <input
              type="checkbox"
              className="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo.id)}
              disabled={toggleTodoMutation.isLoading}
            />
          </div>
        ))}
      </div>

      {(createTodoMutation.error || toggleTodoMutation.error) ? (
        <div className="error">
          Action failed: {
            (createTodoMutation.error as Error)?.message ||
            (toggleTodoMutation.error as Error)?.message ||
            'Unknown error'
          }
        </div>
      ) : null}
    </div>
  );
}

export default App;