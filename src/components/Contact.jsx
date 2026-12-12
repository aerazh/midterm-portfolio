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
      className="border-t border-[#E7DDD3] bg-[#F4EFE9] py-20 dark:border-[#302A25] dark:bg-[#1D1916]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C88A7A]">
            Get In Touch
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2B2420] dark:text-[#F5EFE8] sm:text-4xl">
            Let's create something lovely together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5149] dark:text-[#CFC5BC]">
            Whether you want to collaborate on a project, talk about design, or
            just say hello, my inbox is always open.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-sm font-medium text-[#2B2420] dark:text-[#F5EFE8]">
            <p className="text-[#5C5149] dark:text-[#CFC5BC]">
              Location: Parañaque City, Philippines
            </p>
            <a
              href="mailto:laizamhidalgo@gmail.com"
              className="hover:text-[#C88A7A]"
            >
              E-mail: laizamhidalgo@gmail.com
            </a>
            <a
              href="https://github.com/aerazh"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#C88A7A]"
            >
              GitHub: github.com/aerazh
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#C88A7A]"
            >
              LinkedIn: lzhidalgo@student.apc.edu.ph
            </a>
          </div>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="rounded-3xl border border-[#E7DDD3] bg-white p-6 shadow-sm dark:border-[#302A25] dark:bg-[#211C19] sm:p-8"
        >
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C5149] dark:text-[#CFC5BC]">
                Your Name
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder="Juan Dela Cruz"
                className="w-full rounded-xl border border-[#DFD2C5] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2B2420] outline-none focus:border-[#C88A7A] dark:border-[#3D352E] dark:bg-[#171412] dark:text-[#F5EFE8]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C5149] dark:text-[#CFC5BC]">
                Email Address
              </label>
              <input
                type="email"
                value={senderEmail}
                onChange={(event) => setSenderEmail(event.target.value)}
                placeholder="jdlcruz@example.com"
                className="w-full rounded-xl border border-[#DFD2C5] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2B2420] outline-none focus:border-[#C88A7A] dark:border-[#3D352E] dark:bg-[#171412] dark:text-[#F5EFE8]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C5149] dark:text-[#CFC5BC]">
                Message
              </label>
              <textarea
                rows="4"
                value={senderMessage}
                onChange={(event) => setSenderMessage(event.target.value)}
                placeholder="Tell me about your project..."
                className="w-full rounded-xl border border-[#DFD2C5] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2B2420] outline-none focus:border-[#C88A7A] dark:border-[#3D352E] dark:bg-[#171412] dark:text-[#F5EFE8]"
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
              className="mt-2 rounded-full bg-[#2B2420] py-3.5 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#C88A7A] dark:bg-[#E5A998] dark:text-[#171412] dark:hover:bg-[#F5EFE8]"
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