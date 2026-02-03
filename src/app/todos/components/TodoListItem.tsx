'use client'; // Turns into a client component

import { useState } from 'react';
import { Todo } from './TodoListServer';
import toast from 'react-hot-toast';
import Link from 'next/link';

type Props = {
  todo: Todo;
};

const TodoListItem = ({ todo }: Props) => {
  const [completed, setCompleted] = useState<boolean>(todo.completed);

  const handleToggle = () => {
    toast.success(`Todo set to ${!completed ? 'COMPLETED' : 'NOT COMPLETED'}`);
    setCompleted((prev) => !prev);
  };

  return (
    <li>
      <Link className="underline" href={`/todos/${todo.id}`}>
        {todo.todo}
      </Link>
      <button className="border" onClick={handleToggle}>
        {completed ? 'Completed' : 'Not Completed'}
      </button>
    </li>
  );
};

export default TodoListItem;
