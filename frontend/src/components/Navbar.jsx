import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="relative bg-gray-200 text-black p-3 rounded-b-lg border-b-2 border-gray-300">
      <div className="flex justify-between items-center ">
        <h1 className="text-xl font-bold">
          <Link to="/">CampusDesk</Link>
        </h1>
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/developers">Developers</NavLink>
          <NavLink className="bg-gray-500 text-white px-4 py-1 rounded-full">
            Log In
          </NavLink>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {" "}
          ☰{" "}
        </button>
        {open && (
          <div className="absolute right-3 top-full mt-2 z-10 flex flex-col gap-3 rounded-lg border border-gray-300 bg-white p-4 shadow-lg md:hidden">
            <NavLink to="/about" onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            <NavLink to="/developers" onClick={() => setOpen(false)}>
              Developers
            </NavLink>
            <NavLink to="/login" onClick={() => setOpen(false)}>
              Log In{" "}
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}
