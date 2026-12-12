import React, { useState } from 'react';

function Contact() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  function handleFormSubmit(event) {
    event.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    if (senderName.trim() === '') {
      setErrorMessage('Please enter your name.');
      return;
    }

    if (senderEmail.trim() === '' || !senderEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (senderMessage.trim().length < 10) {
      setErrorMessage('Please write a message of at least 10 characters.');
      return;
    }

    setSuccessMessage(
      `Thank you, ${senderName}! Your message has been received.`
    );
    setSenderName('');
    setSenderEmail('');
    setSenderMessage('');
  }

  return (
    <section
      id="contact"
      className="border-t border-[#EBD7DD] bg-[#F6ECEF] py-20 dark:border-[#452E37] dark:bg-[#23171C]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B85C75] dark:text-[#E69FB3]">
            Get In Touch
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#3B232B] dark:text-[#F9EEF2] sm:text-5xl">
            Let's create something lovely together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#70525C] dark:text-[#D4BAC3]">
            Whether you want to collaborate on a project, talk about design, or
            just say hello, my inbox is always open.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-sm font-medium text-[#3B232B] dark:text-[#F9EEF2]">
            <p className="text-[#70525C] dark:text-[#D4BAC3]">
              Location: Parañaque City, Philippines
            </p>
            <a
              href="mailto:laizamhidalgo@gmail.com"
              className="transition hover:text-[#B85C75] dark:hover:text-[#E69FB3]"
            >
              Email: laizamhidalgo@gmail.com
            </a>
            <a
              href="https://github.com/aerazh"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#B85C75] dark:hover:text-[#E69FB3]"
            >
              GitHub: github.com/aerazh
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#B85C75] dark:hover:text-[#E69FB3]"
            >
              LinkedIn: lzhidalgo@student.apc.edu.ph
            </a>
          </div>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="rounded-3xl border border-[#EBD7DD] bg-white p-6 shadow-sm dark:border-[#452E37] dark:bg-[#2B1D23] sm:p-8"
        >
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#70525C] dark:text-[#D4BAC3]">
                Your Name
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder="Liara Hidalgo"
                className="w-full rounded-xl border border-[#EBD7DD] bg-[#FDF9FA] px-4 py-3 text-sm text-[#3B232B] outline-none focus:border-[#B85C75] dark:border-[#452E37] dark:bg-[#1A1115] dark:text-[#F9EEF2]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#70525C] dark:text-[#D4BAC3]">
                Email Address
              </label>
              <input
                type="email"
                value={senderEmail}
                onChange={(event) => setSenderEmail(event.target.value)}
                placeholder="lzhidalgo@example.com"
                className="w-full rounded-xl border border-[#EBD7DD] bg-[#FDF9FA] px-4 py-3 text-sm text-[#3B232B] outline-none focus:border-[#B85C75] dark:border-[#452E37] dark:bg-[#1A1115] dark:text-[#F9EEF2]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#70525C] dark:text-[#D4BAC3]">
                Message
              </label>
              <textarea
                rows="4"
                value={senderMessage}
                onChange={(event) => setSenderMessage(event.target.value)}
                placeholder="Tell me about your project..."
                className="w-full rounded-xl border border-[#EBD7DD] bg-[#FDF9FA] px-4 py-3 text-sm text-[#3B232B] outline-none focus:border-[#B85C75] dark:border-[#452E37] dark:bg-[#1A1115] dark:text-[#F9EEF2]"
              />
            </div>

            {errorMessage !== '' && (
              <p className="rounded-xl bg-red-50 px-4 py-2 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                {errorMessage}
              </p>
            )}

            {successMessage !== '' && (
              <p className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                {successMessage}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 rounded-full bg-[#B85C75] py-3.5 text-sm font-semibold text-white transition hover:bg-[#943B54] active:scale-95 dark:bg-[#E69FB3] dark:text-[#1A1115] dark:hover:bg-[#F9EEF2]"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;