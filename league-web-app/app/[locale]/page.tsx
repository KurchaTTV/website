"use client";
import myStyles from "../mainStyles.module.css";
import { ArrowDown } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";
import { PT_Serif } from "next/font/google";
import Dropdown from "@/components/kDropdown";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import setCookie from "@/helpers/cookieHelper";
import { redirect } from "next/navigation";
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
interface locale {
  displayName: string;
  locale: string;
}
export default function Home() {
  const t = useTranslations("HomePage");

  const locales: Record<string, string> = {
    Русский: "ru",
    English: "en",
  };

  const languages: string[] = ["English", "Русский"];
  const [currentLanguage, setCurrentLanguage] = useState<string>(languages[0]);

  function setCurrentLanguageWrapper(language: string) {
    setCurrentLanguage(language);
    redirect(locales[language]);
  }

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
          onValueChange={setCurrentLanguageWrapper}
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
              <p className="hidden md:block">{t("title")}</p>
            </Link>
          );
        })}
      </main>
    </div>
  );
}
