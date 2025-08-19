import { useState } from "react";
import { navLinks } from "../constants/index.js";

function NavItems() {
  return (
    <ul className="flex gap-10">
      {navLinks.map((item, index) => (
        <li className="nav-li" key={index}>
          <a className="nav-li-a" href={item.href}>
            {item.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Navbar(props) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/90 front-dev">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center py-5 mx-auto c-space">
          <a
            href="/"
            className="text-neutral-400 font-bold text-xl hover:text-white transition-colors duration-300"
          >
            {props.text}
          </a>
          <button
            className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex"
            aria-label="Toggle menu"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            <img
              src={isOpen ? "./assets/close.svg" : "./assets/menu.svg"}
              alt="toggle"
              className="w-6 h-6 cursor-pointer"
            />
          </button>
          <nav className="sm:flex hidden">
            <NavItems />
          </nav>
        </div>
      </div>
      <div className={`nav-sidebar ${isOpen ? 'max-h-screen':'max-h-0'}`}>
        <nav className="p-5">
          <NavItems />
        </nav>
      </div>
    </header>
  );
}
export default Navbar;
