import { useEffect, useRef } from "react";
import { Home, User, FolderKanban, Code2, Mail, ChevronRight } from "lucide-react";

const links = [
  { label: "Home", id: "home", Icon: Home },
  { label: "About Me", id: "about", Icon: User },
  { label: "Portfolio", id: "project", Icon: FolderKanban },
  { label: "Skills", id: "skill", Icon: Code2 },
];

const itemClass =
  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-gray-900 cursor-pointer transition-colors hover:bg-black/10";

function MenuCard({ showState, onClose, onNavigate, handleContactForm }) {
  const menuRef = useRef(null);

  useEffect(() => {
    if (!showState) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (e) => e.key === "Escape" && onClose();
    const onOutsideClick = (e) => {
      if (menuRef.current?.contains(e.target)) return;
      if (e.target.closest("[data-menu-toggle]")) return;
      onClose();
    };
    // close if the screen grows past the mobile breakpoint
    const desktop = window.matchMedia("(min-width: 640px)");
    const onResize = (e) => e.matches && onClose();

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick, true);
    desktop.addEventListener("change", onResize);

    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick, true);
      desktop.removeEventListener("change", onResize);
    };
  }, [showState, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={`sm:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          showState ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <nav
        ref={menuRef}
        inert={!showState}
        className={`sm:hidden fixed top-0 right-0 z-40 h-dvh w-64 overflow-y-auto bg-linear-to-tl from-gray-50 to-gray-400 px-2 pt-20 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showState ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col  pb-14 gap-2">
          {links.map(({ label, id, Icon }) => (
            <li key={id}>
              <button type="button" onClick={() => onNavigate(id)} className={itemClass}>
                <span className="rounded-lg bg-white/40 p-2">
                  <Icon size={18} />
                </span>
                <span className="flex-1 text-left">{label}</span>
                <ChevronRight
                  size={16}
                  className="opacity-40 transition-transform group-hover:translate-x-1 group-hover:opacity-100"
                />
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleContactForm}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[30px] bg-black py-3 font-semibold text-white transition-colors hover:bg-amber-400"
        >
          <Mail size={18} />
          Contact Me
        </button>
      </nav>
    </>
  );
}

export default MenuCard;