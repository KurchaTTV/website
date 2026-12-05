"use client";
import myStyles from "./mainStyles.module.css";
import { MessageLanguage } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";
import { PT_Serif } from "next/font/google";
const ptSerif = PT_Serif({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pt-serif",
  display: "swap",
});

interface NavigationLink {
  name: string;
  href: string;
}
export default function Home() {
  const links: NavigationLink[] = [
    {
      name: "Страница рун",
      href: "runePage",
    },
  ];

  return (
    <div className={myStyles.kFlexContainer}>
      <main className={`${myStyles.kTop} ${ptSerif.className}`}>
        <button
          id="dropdownDefaultButton"
          data-dropdown-toggle="dropdown"
          className="inline-flex items-center justify-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          type="button"
        >
          Dropdown button
          <svg
            className="w-4 h-4 ms-1.5 -me-0.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 9-7 7-7-7"
            />
          </svg>
        </button>

        <div
          id="dropdown"
          className="z-10 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44"
        >
          <ul
            className="p-2 text-sm text-body font-medium"
            aria-labelledby="dropdownDefaultButton"
          >
            <li>
              <a
                href="#"
                className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
              >
                Dashboard
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
              >
                Settings
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
              >
                Earnings
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
              >
                Sign out
              </a>
            </li>
          </ul>
        </div>

        <div className="p-3 flex flex-row self-center"></div>

        {links.map((link) => {
          return (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center justify-center gap-2 rounded-md text-sm font-medium "
            >
              <Image
                src="/assets/runes/perk-images/styles/RunesIcon.png"
                width={32}
                height={32}
                alt={""}
              />
              <p className="hidden md:block">{link.name}</p>
            </Link>
          );
        })}
      </main>
      <script src="../path/to/flowbite/dist/flowbite.min.js" async></script>
    </div>
  );
}
