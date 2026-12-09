import Link from "next/link";

function Navbar() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <nav
        aria-label="Navegação principal"
        className="flex min-h-14 items-center px-4 sm:min-h-16 sm:px-6"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded px-2 py-1.5 text-xl font-medium hover:bg-primary-foreground/15 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span aria-hidden="true" className="relative size-5 shrink-0">
            <span className="absolute inset-x-0 top-0.5 h-1.5 rounded-sm bg-current" />
            <span className="absolute inset-x-0.5 bottom-0.5 top-2 rounded-b-sm border-2 border-t-0 border-current" />
            <span className="absolute bottom-0.5 left-1/2 h-2 w-1.5 -translate-x-1/2 rounded-t-sm border-2 border-b-0 border-current" />
          </span>
          <span>Code Invoice</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
