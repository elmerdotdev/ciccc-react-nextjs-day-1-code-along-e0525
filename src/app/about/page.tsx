import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'This is the about page.',
};

const About = () => {
  return (
    <div>
      <h1>About Us</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus rerum a
        est quod, non corporis sunt esse dolorem blanditiis hic?
      </p>
    </div>
  );
};

export default About;
