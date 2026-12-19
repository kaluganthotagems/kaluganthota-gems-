import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { brandLogo, defaultAuthor } from "../data/articles";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Sapphires", path: "/?category=Sapphires" },
    { name: "Mining & Origin", path: "/?category=Mining" },
    { name: "Jewelry & Orders", path: "/?category=Jewelry" },
    { name: "Rough Parcels", path: "/?category=Rough" },
    { name: "Wholesale & Shipping", path: "/wholesale" },
    { name: "Export & Guide", path: "/?category=Export" },
    { name: "Gallery", path: "/photography" },
    { name: "About", path: "/about" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-ink/25 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 left-0 z-[100] w-full max-w-sm bg-paper shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-ink/10">
              <div className="flex items-center gap-2.5">
                <img
                  src={brandLogo}
                  alt="Kaluganthota Gems logo"
                  className="h-8 w-8 rounded-full object-cover shrink-0"
                />
                <span className="font-serif text-lg font-semibold tracking-tight text-ink">
                  {defaultAuthor.company}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2 text-ink-light hover:text-ink transition-colors cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-8 flex flex-col gap-5 justify-center" aria-label="Primary">
              {links.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + idx * 0.04 }}
                >
                  <Link
                    to={link.path}
                    onClick={onClose}
                    className="font-serif text-3xl sm:text-4xl text-ink hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="p-8 border-t border-ink/10 space-y-2 text-sm text-ink-light">
              <a href={defaultAuthor.phoneHref} className="block hover:text-accent transition-colors tabular-nums">
                {defaultAuthor.phone}
              </a>
              <div className="flex flex-wrap gap-4 font-medium">
                <a href={`mailto:${defaultAuthor.email}`} className="hover:text-accent transition-colors">
                  Email MD
                </a>
                <a href={`mailto:${defaultAuthor.salesEmail}`} className="hover:text-accent transition-colors">
                  Sales
                </a>
                <a href={defaultAuthor.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
