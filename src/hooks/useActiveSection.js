import { useEffect, useState } from "react";

export default function useActiveSection(navItems, offsetY = 300) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= offsetY);

      const offsets = navItems
        .map(({ id }) => {
          const section = document.getElementById(id);
          if (!section) return null;

          const rect = section.getBoundingClientRect();
          return { id, top: Math.abs(rect.top) };
        })
        .filter(Boolean);

      if (offsets.length === 0) return;

      const closest = offsets.reduce((prev, curr) =>
        prev.top < curr.top ? prev : curr
      );

      setActiveSection(closest.id);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems, offsetY]);

  return { isScrolled, activeSection };
}
