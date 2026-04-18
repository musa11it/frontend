import ChatBot from '../components/ChatBot';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';

const OutletLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar />
      <main className="pt-16 sm:pt-20 flex-1 overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};
export default OutletLayout;
