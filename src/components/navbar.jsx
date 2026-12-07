// @flow strict
import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Link from "@/components/common/link";

const navigationLinks = [
  { label: "ABOUT", href: "/#about" },
  { label: "SKILLS", href: "/#skills" },
  { label: "EDUCATION", href: "/#education" },
  { label: "ACCOMPLISHMENTS", href: "/#accomplishments" },
  { label: "PROJECTS", href: "/#projects" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <nav aria-label="Primary navigation" className="relative z-50 bg-transparent">
      <div className="relative flex flex-wrap items-center justify-between py-5">
        <Link
          href="/"
          className="text-xl font-bold text-[#16f2b3] sm:text-2xl md:text-3xl"
        >
          MALLELA HARISH
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#16f2b3] lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="navbar-default"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>

        <ul
          className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 top-full z-50 w-full flex-col rounded-lg border border-[#1a1443] bg-[#0d1224] py-2 shadow-xl lg:static lg:ml-auto lg:flex lg:w-fit lg:flex-row lg:items-center lg:justify-end lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          id="navbar-default"
        >
          {navigationLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                className="block rounded-md px-4 py-3 text-base text-white no-underline outline-none transition-colors duration-300 hover:bg-white/5 hover:text-pink-600 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#16f2b3] lg:px-2 lg:py-2 lg:hover:bg-transparent"
                href={href}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
