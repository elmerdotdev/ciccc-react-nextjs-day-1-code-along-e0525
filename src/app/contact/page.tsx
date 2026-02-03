// Server component
import { Metadata } from 'next';
import ContactInput from './components/ContactInput';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'This is the contact page.',
};

const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <ContactInput />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptas rem
        provident sunt sequi hic fugiat beatae dolorum perferendis iure.
        Tempore, laudantium nobis blanditiis deserunt laboriosam nisi voluptate
        voluptatibus expedita reprehenderit!
      </p>
    </div>
  );
};

export default Contact;
