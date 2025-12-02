import React, { useEffect } from 'react';
import Icon from './Icon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const script = document.createElement("script");
      script.src = "https://link.zento.tech/js/form_embed.js";
      script.async = true;
      document.body.appendChild(script);

      return () => {
        document.body.style.overflow = 'unset';
        if(document.body.contains(script)) {
            document.body.removeChild(script);
        }
      };
    } else {
        document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col animate-[fadeIn_0.3s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
        >
          <Icon name="close" className="text-2xl text-gray-500 dark:text-gray-400" />
        </button>
        
        <div className="p-6 sm:p-8 lg:p-10 pb-0">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-2 text-[#111817] dark:text-white">Schedule Your Appointment</h2>
            <p className="text-gray-600 dark:text-gray-300">Take the first step towards feeling better. Select a time that works for you using our online booking system below.</p>
          </div>
        </div>

        <div className="flex-grow bg-white dark:bg-gray-800 px-2 sm:px-6 lg:px-10 pb-6 sm:pb-10 min-h-[600px]">
             <iframe 
                src="https://link.zento.tech/widget/booking/WDUNJRHghwd5wQuYW3xX" 
                style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "600px" }}
                scrolling="no" 
                id="WDUNJRHghwd5wQuYW3xX_1764585448904"
                title="Appointment Booking"
              ></iframe>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;