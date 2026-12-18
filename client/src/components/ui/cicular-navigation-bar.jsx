import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";

export default function CircularNavigation({ navItems, isOpen, toggleMenu }) {
  const [hoveredItem, setHoveredItem] = useState(null);

  if (!isOpen) return null;

  return (
    <div className="fixed h-screen w-full flex items-center justify-center bg-background z-[9000]">
      <div
        className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[10000]"
        onClick={toggleMenu}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="relative aspect-square w-[420px] max-w-screen rounded-full flex items-center justify-center backdrop-blur-xl"
          style={{
            background: "rgba(23, 23, 23, 0.97)",
            border: "1px solid #292929",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={toggleMenu}
            className="absolute aspect-square flex items-center justify-center w-12 h-12 rounded-full bg-[#111111] text-[#FFFFFF] border border-[#292929] hover:bg-[#C90012] hover:border-[#C90012] transition-colors shadow-lg z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {navItems.map((item, index) => {
            const Icon = item.icon;
            const angle = (360 / navItems.length) * index;

            return (
              <div
                key={item.name}
                className="absolute"
                style={{
                  transform: `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`,
                }}
              >
                <Link
                  href={item.href}
                  className={`flex flex-col items-center justify-center w-20 h-20 aspect-square rounded-full transition-all duration-200 no-decoration ${
                    hoveredItem === item.name
                      ? "bg-[#C90012] text-[#FFFFFF] border border-[#C90012] shadow-lg scale-105"
                      : "text-[#CCCCCC] hover:text-[#FFFFFF] border border-transparent"
                  }`}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={toggleMenu}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-xs font-medium" style={{ textDecoration: "none" }}>
                    {item.name}
                  </span>
                </Link>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
