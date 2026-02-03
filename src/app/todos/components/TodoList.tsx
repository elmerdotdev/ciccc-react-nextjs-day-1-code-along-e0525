'use client';

import { useState } from 'react';
import { Todo } from './TodoListServer';
import TodoListItem from './TodoListItem';

type Props = {
  todosFromServer: Todo[];
};

const TodoList = ({ todosFromServer }: Props) => {
  const [todos, setTodos] = useState<Todo[]>(todosFromServer);

  const handleAdd = () => {};
  const handleUpdate = () => {};
  const handleDelete = () => {};

  return (
    <div>
      <ul>
        {todos.map((t) => (
          <TodoListItem key={t.id} todo={t} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
