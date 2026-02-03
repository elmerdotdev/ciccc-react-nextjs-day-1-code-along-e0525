import TodoList from './TodoList';

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
}

const TodoListServer = async () => {
  const res = await fetch('https://dummyjson.com/todos');
  const data = await res.json();
  const todos: Todo[] = data.todos; // You can pass this to as a prop to a client component to enable states

  return (
    <div>
      <TodoList todosFromServer={todos} />
    </div>
  );
};

export default TodoListServer;
