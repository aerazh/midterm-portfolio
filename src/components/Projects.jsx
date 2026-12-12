import React, { useState, useEffect } from 'react';

function ProjectCard({
  title,
  category,
  shortDescription,
  techTags,
  imageUrl,
  onOpenDetails,
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E7DDD3] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-[#302A25] dark:bg-[#211C19]">
      <div className="h-52 w-full overflow-hidden bg-[#EFE6DD] dark:bg-[#2B2420]">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C88A7A]">
          {category}
        </span>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2B2420] dark:text-[#F5EFE8]">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5C5149] dark:text-[#CFC5BC]">
          {shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techTags.map((tag, index) => {
            return (
              <span
                key={index}
                className="rounded-full bg-[#F7EBE7] px-3 py-1 text-xs font-medium text-[#8C4F41] dark:bg-[#312521] dark:text-[#E5A998]"
              >
                {tag}
              </span>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="mt-6 w-full rounded-full border border-[#2B2420] py-2.5 text-sm font-semibold text-[#2B2420] transition hover:bg-[#2B2420] hover:text-[#FAF7F2] dark:border-[#E5A998] dark:text-[#E5A998] dark:hover:bg-[#E5A998] dark:hover:text-[#171412]"
        >
          View Project Details
        </button>
      </div>
    </div>
  );
}