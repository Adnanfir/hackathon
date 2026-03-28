import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";
import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-brand-100 text-brand-800" : "text-slate-600 hover:bg-slate-100"
  }`;

export function NavBar() {
  const { user } = useUser();

  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="font-display text-lg font-semibold text-brand-700">
          CampusCollab
        </Link>

        <nav className="flex max-w-[min(100%,14rem)] flex-1 items-center gap-1 overflow-x-auto sm:max-w-none">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <SignedIn>
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/projects/new" className={linkClass}>
              New project
            </NavLink>
            <NavLink to="/profile" className={linkClass}>
              Profile
            </NavLink>
          </SignedIn>
        </nav>

        <div className="flex items-center gap-3">
          <SignedOut>
            <Link
              to="/sign-in"
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              Sign in
            </Link>
          </SignedOut>
          <SignedIn>
            <span className="hidden text-sm text-slate-500 md:inline">
              {user?.primaryEmailAddress?.emailAddress}
            </span>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
