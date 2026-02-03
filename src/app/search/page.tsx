type Props = {
  searchParams: Promise<{ keyword?: string }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { keyword } = await searchParams;
  return {
    title: `Search results for ${keyword}`,
    description: 'Search results page',
  };
}

const page = async ({ searchParams }: Props) => {
  const { keyword } = await searchParams;

  return (
    <div>
      <h1>Search Keyword: {keyword}</h1>
    </div>
  );
};

export default page;
