import { Todo } from '../components/TodoListServer';
import CompleteButton from './components/CompleteButton';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return {
    title: `Slug: ${slug}`,
    description: `This is the page for todo id ${slug}.`,
  };
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const res = await fetch(`https://dummyjson.com/todos/${slug}`);
  const data: Todo = await res.json();

  return (
    <div>
      <h1>Slug: {slug}</h1>
      <CompleteButton todoCompleted={data.completed} />
      <p>{data.todo}</p>
    </div>
  );
};

export default page;
