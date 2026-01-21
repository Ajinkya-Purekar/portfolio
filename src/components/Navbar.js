import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sections = ["about", "projects", "skills", "education", "contact"];
const NAVBAR_HEIGHT = 96; // adjust according to your navbar height

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const ignoreScroll = useRef(false); // prevent scroll spy for a short time

  /* Scroll Spy */
  useEffect(() => {
    const handleScroll = () => {
      if (ignoreScroll.current) return; // skip while clicking
      const scrollPos = window.scrollY + NAVBAR_HEIGHT + 1;

      for (let i = 0; i < sections.length; i++) {
        const current = document.getElementById(sections[i]);
        const next = document.getElementById(sections[i + 1]);
        if (
          current &&
          scrollPos >= current.offsetTop &&
          (!next || scrollPos < next.offsetTop)
        ) {
          setActive(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // on load
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  /* Handle click on links */
  const handleClick = (id) => {
    setActive(id);
    ignoreScroll.current = true;
    setTimeout(() => {
      ignoreScroll.current = false;
    }, 200); // wait 200ms for scroll to settle
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">AP</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {sections.map((id) => (
            <NavLink
              key={id}
              id={id}
              active={active}
              handleClick={handleClick}
            />
          ))}
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -300, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 text-xl"
          >
            {sections.map((id) => (
              <MobileLink
                key={id}
                id={id}
                active={active}
                handleClick={handleClick}
                setOpen={setOpen}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Desktop Link */
function NavLink({ id, active, handleClick }) {
  return (
    <a
      href={`#${id}`}
      onClick={() => handleClick(id)}
      className={`capitalize transition ${
        active === id
          ? "text-blue-400 font-semibold border-b-2 border-blue-400"
          : "text-white hover:text-blue-400"
      }`}
    >
      {id}
    </a>
  );
}

/* Mobile Link */
function MobileLink({ id, active, handleClick, setOpen }) {
  return (
    <a
      href={`#${id}`}
      onClick={() => {
        handleClick(id);
        setOpen(false);
      }}
      className={`capitalize transition ${
        active === id
          ? "text-blue-400 font-semibold"
          : "text-white hover:text-blue-400"
      }`}
    >
      {id}
    </a>
  );
}
