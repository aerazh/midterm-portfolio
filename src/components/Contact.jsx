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
            ✦ Get In Touch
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
          className="relative overflow-hidden rounded-3xl border border-[#EBD7DD] bg-white p-6 shadow-lg shadow-[#B85C75]/10 dark:border-[#452E37] dark:bg-[#2B1D23] sm:p-8"
        >
          <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#E69FB3] via-[#F2C6B4] to-[#B85C75]" />

          <div className="mb-5 flex items-center justify-between pt-1">
            <span className="font-serif text-2xl font-semibold italic text-[#3B232B] dark:text-[#F9EEF2]">
              Send a Note
            </span>
            <span className="rounded-full bg-[#F9E6EC] px-3 py-1 font-serif text-xs font-semibold italic text-[#943B54] dark:bg-[#3D2630] dark:text-[#F2B8C8]">
              LZH ✦
            </span>
          </div>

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
              className="mt-2 rounded-full bg-gradient-to-r from-[#B85C75] to-[#9E4760] py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 active:scale-95 dark:from-[#E69FB3] dark:to-[#D4829A] dark:text-[#1A1115]"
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