"use client";
import myStyles from "./mainStyles.module.css";
import { ArrowDown } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";
import { PT_Serif } from "next/font/google";
import Dropdown from "@/components/kDropdown";
import { useState } from "react";
import { ChakraProvider } from "@chakra-ui/react";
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
  const languages: string[] = ["English", "Русский"];
  const [currentLanguage, setCurrentLanguage] = useState<string>(languages[0]);
  const links: NavigationLink[] = [
    {
      name: "Страница рун",
      href: "runePage",
    },
  ];

  return (
    <div className={myStyles.kFlexContainer}>
      <main className={`${myStyles.kTop} ${ptSerif.className}`}>
        <Dropdown
          items={languages}
          defaultValue={languages[0]}
          onValueChange={setCurrentLanguage}
        ></Dropdown>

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
    </div>
  );
}
