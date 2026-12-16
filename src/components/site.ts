export const LINKS = {
  youtube: 'https://www.youtube.com/@HeroicSoft',
  // Episode number → YouTube video id
  videos: { '01': 'FTUjIuz9wpk', '02': 'XDXIHexT66k' } as Record<string, string>,
  episode1Id: 'FTUjIuz9wpk',
  linkedin: 'https://www.linkedin.com/in/hasan-kahraman0/',
  github: 'https://github.com/herohasan0',
  email: 'help@heroicsoft.com',
};

export const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10';
export const btnSpark =
  'inline-flex items-center justify-center gap-2 rounded-[10px] bg-spark px-5 py-3.5 font-display text-[16px] font-semibold text-[#15171C] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#F26A1F] active:translate-y-0';
export const linkArrow =
  'group inline-flex items-center gap-2 font-display text-[16px] font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-spark';
