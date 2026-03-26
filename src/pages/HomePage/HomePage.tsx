import './HomePage.scss';
import { MailCard } from '../../components/MailCard';

export const HomePage = () => {
  return (
    <main className='home-page'>
      <h1 className='home-page__title'>Обозреватель почтового ящика</h1>
      <MailCard />
    </main>
  );
};
