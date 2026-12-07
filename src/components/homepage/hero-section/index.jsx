import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import Link from "@/components/common/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";
import {SiCodeforces} from "react-icons/si";
function AnimatedText({ text }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (typeof text !== "string") {
      setDisplayText("");
      return;
    }

    setDisplayText("");
    let index = 0;

    const interval = setInterval(() => {
      if (index >= text.length) {
        clearInterval(interval);
        return;
      }

      const char = text[index];
      if (typeof char === "string") {
        setDisplayText((prev) => prev + char);
      }
      index += 1;
    }, 100); // Adjust the speed as needed

    return () => clearInterval(interval);
  }, [text]);

  return <span className="text-[#16f2b3]">{displayText}</span>;
}

function HeroSection() {
  const description = `${personalData.designation}.`;

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center py-4 lg:min-h-[calc(100vh_-_5rem)] lg:py-12">
      <div className="flex flex-col items-center p-2 pb-20 text-center md:pb-10">
        <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
          Hello 👋, <br />
          I am {' '}
          <span className="text-pink-500">{personalData.name}</span>
          <br />
          <AnimatedText text={description} />
        </h1>

        <div className="my-12 flex items-center gap-5 justify-center">
          <Link href={personalData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-all text-pink-500 hover:scale-125 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3]">
            <BsGithub size={30} />
          </Link>
          <Link href={personalData.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-all text-pink-500 hover:scale-125 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3]">
            <BsLinkedin size={30} />
          </Link>
          <Link href={personalData.codeforces} target="_blank" rel="noopener noreferrer" aria-label="Codeforces profile" className="transition-all text-pink-500 hover:scale-125 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3]">
            <SiCodeforces size={30} />
          </Link>
          <Link href={personalData.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode profile" className="transition-all text-pink-500 hover:scale-125 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3]">
            <SiLeetcode size={30} />
          </Link>
        </div>

        <div className="flex items-center gap-3 justify-center">
          <Link href="#contact" className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 p-[1px] transition-all duration-300 hover:from-pink-500 hover:to-violet-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3]">
            <span className="flex items-center gap-1 rounded-full bg-[#0d1224] px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:gap-3 md:px-8 md:py-4 md:text-sm md:font-semibold">
              <span>Contact me</span>
              <RiContactsFill size={16} />
            </span>
          </Link>

          <Link className="flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:gap-3 hover:text-white hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16f2b3] md:px-8 md:py-4 md:text-sm md:font-semibold" target="_blank" rel="noopener noreferrer" href={personalData.resume}>
            <span>Get Resume</span>
            <MdDownload size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
