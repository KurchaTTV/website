"use client";
import myStyles from "../mainStyles.module.css";
import Image from "next/image";
import Link from "next/link";
import { PT_Serif } from "next/font/google";
import Dropdown from "@/components/kDropdown";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { redirect, useParams } from "next/navigation";
import { Twitch } from "@deemlol/next-icons";

import setCookie from "@/helpers/setCookieHelper";
import { usePathname, useRouter } from "@/src/i18n/navitgation";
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
  const uiTranslation = useTranslations("UI.HomePage");

  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const locale = params.locale as string;

  const locales: Record<string, string> = {
    Русский: "ru",
    English: "en",
  };

  const languages: string[] = ["English", "Русский"];
  const [currentLanguage, setCurrentLanguage] = useState<string>(locale);

  function setCurrentLanguageWrapper(language: string) {
    setCurrentLanguage(language);
    const currentLocaleAsString: string | undefined = locales[language];
    router.replace(pathname, { locale: currentLocaleAsString });
  }

  const links: NavigationLink[] = [
    {
      name: "Страница рун",
      href: "runePage",
    },
  ];

  return (
    <div className={`${myStyles.kFlexContainer} w-full h-full`}>
      <main className={`${myStyles.kTop} ${ptSerif.className}  w-full h-full`}>
        <div className="shrink flex">
          <Dropdown
            items={languages}
            defaultValue={uiTranslation("ChangeLanguageButton")}
            onValueChange={setCurrentLanguageWrapper}
          ></Dropdown>
        </div>

        <div
          className="justify-center 
        flex"
        >
          <div className="w-1/3 flex flex-wrap justify-center items-center ">
            <div className="flex flex-col items-center justify-center ">
              <div className="flex flex-row whitespace-pre">
                <span> {t("GreetingsStart")}</span>
                <a
                  className="flex flex-row whitespace-pre text-purple-700"
                  href="https://www.twitch.tv/kurcha"
                >
                  {t("Name")}
                  <Twitch></Twitch>
                </a>
              </div>
              <div className="text-centerx">{t("GrettingsMiddlePart")}</div>
            </div>
            <div className="flex items-center justify-center">
              {" "}
              <Image
                src="/assets/runes/perk-images/styles/RunesIcon.png"
                width={32}
                height={32}
                alt={""}
              />
            </div>
          </div>

          {/* {links.map((link) => {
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
          })} */}
        </div>
      </main>
    </div>
  );
}
