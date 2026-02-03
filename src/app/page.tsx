import { Metadata } from 'next';
import Image from 'next/image';
import Counter from './components/Counter';

export const metadata: Metadata = {
  title: 'Home',
  description: 'This is my homepage',
  robots: "noindex, nofollow"
};

const Home = () => {
  return (
    <div>
      <h1 className="font-bold">Welcome to my site!</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Assumenda,
        veniam iure distinctio numquam blanditiis consequuntur esse consequatur
        nesciunt pariatur vitae officiis enim! Voluptatem libero illum quae quo
        nulla error reprehenderit? Omnis magnam deleniti odit consequuntur
        eligendi sapiente neque optio quis minus pariatur fugit blanditiis modi,
        suscipit nam excepturi odio sint!
      </p>
      <Image
        src="https://images.unsplash.com/photo-1769251296969-a4c7aa0b4478"
        alt="Flowers"
        width={300}
        height={200}
      />
      <Counter />
    </div>
  );
};

export default Home;
