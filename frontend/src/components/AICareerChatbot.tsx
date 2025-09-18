import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface AICareerChatbotProps {
  onClose: () => void;
}

export function AICareerChatbot({ onClose }: AICareerChatbotProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed bottom-0 right-0 m-4 w-96 h-[70vh] bg-white rounded-lg shadow-xl z-50 flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-bold text-lg">AI Career Assistant</h3>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1">
          <iframe
            src="https://app.thinkstack.ai/bot/previews/iframeview.html?bot=aHR0cHM6Ly9hcHAudGhpbmtzdGFjay5haS9ib3QvaW5kZXguaHRtbD9jaGF0Ym90X2lkPTY4YzI4Y2MyNGEzNDc5ODZlMmQyY2NlOCZ0eXBlPWlubGluZQ=="
            width="100%"
            height="100%"
            frameBorder="0"
            title="AI Career Chatbot"
          ></iframe>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
