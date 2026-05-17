"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type CursorPosition = {
  left: number;
  width: number;
  opacity: number;
};

type NavHeaderItem = {
  name: string;
  path: string;
};

interface NavHeaderProps {
  items: NavHeaderItem[];
  currentPath: string;
}

function NavHeader({ items, currentPath }: NavHeaderProps) {
  const [position, setPosition] = useState<CursorPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const activeIndex = items.findIndex((item) => item.path === currentPath);

  const setCursorFromIndex = (index: number, opacity = 1) => {
    const el = itemRefs.current[index];
    if (!el) return;

    const { width } = el.getBoundingClientRect();
    setPosition({
      width,
      opacity,
      left: el.offsetLeft,
    });
  };

  useEffect(() => {
    if (activeIndex >= 0) {
      setCursorFromIndex(activeIndex, 1);
    }
  }, [activeIndex, currentPath, items]);

  return (
    <ul
      className="relative mx-auto flex w-fit rounded-full border-2 border-blue-500 bg-white p-1"
      onMouseLeave={() => {
        setHoveredIndex(null);
        if (activeIndex >= 0) {
          setCursorFromIndex(activeIndex, 1);
        } else {
          setPosition((prev) => ({ ...prev, opacity: 0 }));
        }
      }}
    >
      {items.map((item, index) => (
        <Tab
          key={item.path}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          highlighted={(hoveredIndex ?? activeIndex) === index}
          onHover={() => {
            setHoveredIndex(index);
            setCursorFromIndex(index, 1);
          }}
        >
          <Link to={item.path} className="block w-full h-full">
            {item.name}
          </Link>
        </Tab>
      ))}

      <Cursor position={position} />
    </ul>
  );
}

const Tab = React.forwardRef<
  HTMLLIElement,
  {
    children: React.ReactNode;
    onHover: () => void;
    highlighted: boolean;
  }
>(({ children, onHover, highlighted }, ref) => {
  return (
    <li
      ref={ref}
      onMouseEnter={onHover}
      className={`relative z-10 cursor-pointer px-3 py-1.5 text-xs uppercase transition-colors md:px-5 md:py-3 md:text-base ${
        highlighted ? "text-white" : "text-slate-700"
      }`}
    >
      {children}
    </li>
  );
});

Tab.displayName = "Tab";

const Cursor = ({ position }: { position: CursorPosition }) => {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.35 }}
      className="absolute z-0 h-7 rounded-full bg-blue-500 md:h-12"
    />
  );
};

export default NavHeader;
