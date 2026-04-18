import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

const ChatBot = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="bg-sohoza-500 text-white p-4 rounded-full shadow-xl hover:bg-sohoza-600 hover:scale-110 transition"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>

      {open && (
        <div className="absolute bottom-14 right-0 w-[calc(100vw-2rem)] max-w-[340px] sm:w-80 h-80 sm:h-96 bg-white text-gray-900 rounded-xl shadow-lg border border-gray-200 p-4 flex flex-col justify-between">
          <div className="font-semibold text-lg">💬 Chat Support</div>
          <div className="flex-1 overflow-auto mt-2 text-sm">
            <p className="text-gray-600">Hi there! How can we help you?</p>
          </div>
          <input
            type="text"
            placeholder="Type a message..."
            className="mt-2 px-3 py-2 text-sm rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:ring-2 focus:ring-sohoza-500/50"
          />
        </div>
      )}
    </div>
  );
};

export default ChatBot;
