import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-8 w-8 text-ivory" />
              <div>
                <div className="text-ivory text-sm tracking-wider2">NRDL</div>
                <div className="text-muted text-[10px] tracking-wider3 uppercase">
                  Neural Representation Dynamics Lab
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted max-w-sm leading-relaxed">
              A small research group focused on understanding how neural
              networks represent, transform, and use structured information
              internally.
            </p>
          </div>
          <div>
            <div className="eyebrow">Navigate</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/research" className="text-ivory/80 hover:text-ivory">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/people" className="text-ivory/80 hover:text-ivory">
                  People
                </Link>
              </li>
              <li>
                <Link href="/updates" className="text-ivory/80 hover:text-ivory">
                  Updates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ivory/80 hover:text-ivory">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">Elsewhere</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/aravinds-kannappan/Neural-Representation-Dynamics-Lab-"
                  target="_blank"
                  rel="noreferrer"
                  className="text-ivory/80 hover:text-ivory"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-ivory/80 hover:text-ivory">
                  Join the lab
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-line/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] tracking-wider2 uppercase text-dim">
          <span>© {new Date().getFullYear()} Neural Representation Dynamics Lab</span>
          <span>Research group / independent</span>
        </div>
      </div>
    </footer>
  );
}
