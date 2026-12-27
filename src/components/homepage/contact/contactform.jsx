// @flow strict
import { isValidEmail } from '@/utils/check-email';
import emailjs from '@emailjs/browser';
import { useState } from 'react';
import { TbMailForward } from "react-icons/tb";
import { toast } from 'react-toastify';

function ContactMe() {
  const [error, setError] = useState({ email: false, required: false });
  const [isSending, setIsSending] = useState(false);
  const [userInput, setUserInput] = useState({
    name: '',
    email: '',
    message: '',
  });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();
    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    }

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const userID = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !userID) {
      toast.error('Email service is not configured.');
      console.error('Missing EmailJS environment variables:', {
        VITE_EMAILJS_SERVICE_ID: Boolean(serviceID),
        VITE_EMAILJS_TEMPLATE_ID: Boolean(templateID),
        VITE_EMAILJS_PUBLIC_KEY: Boolean(userID),
      });
      return;
    }

    try {
      setIsSending(true);
      // Send email using EmailJS
      const data={
        to_name: 'Mallela Harish',
        from_name: userInput.name,
        message: userInput.message,
        reply_to: userInput.email
      }
      const res = await emailjs.send(serviceID, templateID, data, userID);
      console.log(res)
      if (res.status === 200 ) {
   
        toast.success('Message sent successfully!');
        setUserInput({
          name: '',
          email: '',
          message: '',
        });
      }
    } catch (error) {
      const message = error?.text || error?.message || 'Please try again.';
      toast.error(`Unable to send message: ${message}`);
      console.error('EmailJS send failed:', error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contact with me
      </p>
      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <p className="text-sm text-[#d3d8e8]">
          
        </p>
        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSendMail}>
          <div className="flex flex-col gap-2">
            <label className="text-base" htmlFor="contact-name">Your Name: </label>
            <input
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus-visible:ring-2 focus-visible:ring-[#16f2b3] ring-0 outline-0 transition-all duration-300 px-3 py-2"
              id="contact-name"
              type="text"
              maxLength="100"
              required
              onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
              onBlur={checkRequired}
              value={userInput.name}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base" htmlFor="contact-email">Your Email: </label>
            <input
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus-visible:ring-2 focus-visible:ring-[#16f2b3] ring-0 outline-0 transition-all duration-300 px-3 py-2"
              id="contact-email"
              type="email"
              maxLength="100"
              required
              aria-invalid={error.email}
              aria-describedby={error.email ? "contact-email-error" : undefined}
              value={userInput.email}
              onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError({ ...error, email: !isValidEmail(userInput.email) });
              }}
            />
            {error.email && <p className="text-sm text-red-400" id="contact-email-error">Please provide a valid email!</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base" htmlFor="contact-message">Your Message: </label>
            <textarea
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus-visible:ring-2 focus-visible:ring-[#16f2b3] ring-0 outline-0 transition-all duration-300 px-3 py-2"
              id="contact-message"
              maxLength="500"
              name="message"
              required
              onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
              onBlur={checkRequired}
              rows="4"
              value={userInput.message}
            />
          </div>
          <div className="flex flex-col items-center gap-2">
            {error.required && <p className="text-sm text-red-400" role="alert">Name, email, and message are required!</p>}
            <button
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 md:px-12 py-2.5 md:py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16f2b3] md:font-semibold"
              type="submit"
              disabled={isSending}
            >
              <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              <TbMailForward className="mt-1" size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactMe;
