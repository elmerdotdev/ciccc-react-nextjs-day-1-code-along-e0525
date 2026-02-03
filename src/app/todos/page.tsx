import { Metadata } from 'next';
// import TodoList from './components/TodoList';
import TodoListServer from './components/TodoListServer';

export const metadata: Metadata = {
  title: 'To Dos',
  description: 'This is the todos page.',
};

const Todos = () => {
  return (
    <div>
      <h3>To Dos</h3>
      <TodoListServer />
      {/* <TodoList /> */}
    </div>
  );
};

export default Todos;
