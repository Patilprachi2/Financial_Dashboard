"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Menu } from "lucide-react";
import { useState } from "react";
const items = [
  "CRM","Utilities","Insurance","Assets","Mutual","Research",
  "Transact Online","Goal GPS","Financial Planning","Wealth Report","Other"
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 backdrop-blur sticky top-0 z-30">
      <div className="container-max flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          <button className="md:hidden btn" onClick={()=>setOpen(!open)} aria-label="Open menu"><Menu size={18}/></button>
          <Link href="/" className="font-bold text-lg">FinDash</Link>
        </div>
        <nav className="hidden md:flex items-center gap-3">
          {items.map((i)=>(
            <Link key={i} href="#" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">{i}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle/>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700">
          <div className="container-max py-2 grid grid-cols-2 gap-2">
            {items.map((i)=>(
              <Link key={i} href="#" className="text-sm btn">{i}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
