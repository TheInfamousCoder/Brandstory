import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = ({ sectionRefs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const navLinks = [
    { label: "Home", refKey: "home" },
    { label: "Solutions", refKey: "solutions" },
    { label: "Services", refKey: "services" },
    { label: "Key Areas", refKey: "keyareas" },
    { label: "FAQ", refKey: "faq" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (refKey) => {
    const ref = sectionRefs[refKey];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-2 z-50 left-0 right-0 shadow-md md:w-7xl w-[92%] mx-auto ${
        isSticky ? "bg-white/45 backdrop-blur-2xl sticky_nav" : ""
      } rounded-md`}
    >
      <div className="w-full mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#845ef7]">BrandStory</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(link.refKey);
                }}
                className={`${
                  isSticky ? "text-gray-700" : "text-white"
                } hover:text-[#845ef7] transition relative before:content-[''] before:absolute before:bottom-[-2px] before:left-0 before:w-0 before:h-[2px] before:bg-[#845ef7] hover:before:w-full before:transition-all before:duration-300`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X
                size={28}
                className={`${isSticky ? "text-gray-700" : "text-white"}`}
              />
            ) : (
              <Menu
                size={28}
                className={`${isSticky ? "text-gray-700" : "text-white"}`}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-start gap-4 px-4 pb-4 bg-white/30 backdrop-blur-2xl mobile_menu">
          {navLinks.map((link) => (
            <li key={link.label} className="w-full">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(link.refKey);
                }}
                className={`block w-full py-2 ${
                  isSticky ? "text-gray-700" : "text-white"
                } hover:text-[#845ef7] border-b border-gray-300 `}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
