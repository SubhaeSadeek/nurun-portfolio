
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer footer-center bg-neutral text-neutral-content p-10">
      <aside>
        <Link href="#home" className="text-3xl font-bold">
          Nurun Nabi<span className="text-primary"> ↗</span>
        </Link>

        <p className="max-w-md text-neutral-content/70">
          Building, learning, and growing one line of code at a time.
        </p>

        <p className="text-sm mt-3">
          Copyright &copy; 2026 - Nurun Nabi.
          All rights reserved.
        </p>
      </aside>

     
    </footer>
  );
}
