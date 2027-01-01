import MenuCard from "@/subComponent/menu";
import SendEmail from "@/subComponent/sendEmail";
import { useCallback, useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { ContactFormContext } from "@/context/cardContextProvider";

const desktopLinks = [
  {label:"Home", id:'home'},
  { label: "About", id: "about" },
  { label: "Portfolio", id: "project" },
  { label: "Skills", id: "skill" },
];

function Navbar() {
  const [menuState, setMenuState] = useState(false);
  const {isOpen, handleFormState}  = useContext(ContactFormContext)
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = useCallback(() => setMenuState(false), []);

  const goTo = (id) => {
        closeMenu();
        const onHome = location.pathname === "/";
        if (!onHome) navigate("/");

        setTimeout(
          () => {
            if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
            else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          },
          onHome ? 50 : 500
        );
    };




  return (
    <>
      <nav className="fixed top-3 z-50 flex w-[99%] items-center justify-between rounded-2xl px-5 lg:px-9">
        <Link to="/" onClick={closeMenu}>
          <h1 className="cursor-pointer text-3xl font-bold backdrop-blur-2xl rounded-[30px]  text-gray-700">
            Rakesh <span className="text-4xl text-black">.</span>
          </h1>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 font-semibold sm:flex lg:gap-4">
          {desktopLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className="cursor-pointer rounded-xl px-4 py-2 transition-all duration-300 hover:bg-white/10 hover:text-slate-400"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex">
          <Button onClick={handleFormState} className="rounded-[30px] bg-black text-white">
            <ArrowRight />
            Get In Touch
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          data-menu-toggle
          onClick={() => setMenuState((prev) => !prev)}
          aria-label={menuState ? "Close menu" : "Open menu"}
          aria-expanded={menuState}
          className="rounded-xl bg-white/10 p-2 text-black sm:hidden"
        >
          {menuState ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Outside <nav> so it can sit underneath the navbar */}
      <MenuCard
        showState={menuState}
        onClose={closeMenu}
        onNavigate={goTo}
      
      />



      <SendEmail />
    </>
  );
}

export default Navbar;