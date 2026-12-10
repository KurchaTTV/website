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
import TabContainer, { KTab } from "@/components/kTab";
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
  //Localization variables
  const t = useTranslations("HomePage");
  const uiTranslation = useTranslations("UI.HomePage");
  const runeText = useTranslations("HomePage.Runes");

  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const locale = params.locale as string;
  const locales: Record<string, string> = {
    Русский: "ru",
    English: "en",
  };
  const languages: string[] = ["English", "Русский"];
  const runePageStylings =
    "me-2 hover:bg-sky-900 hover:grayscale-0 grayscale-60";
  const RunePages: KTab[] = [
    {
      title: runeText("Precision"),
      iconPath: "/assets/runes/perk-images/Styles/7200_Domination.png",
      tabClassName: runePageStylings,
    },
    {
      title: runeText("Domination"),
      iconPath: "/assets/runes/perk-images/Styles/7201_Precision.png",
      tabClassName: runePageStylings,
    },
    {
      title: runeText("Sorcery"),
      iconPath: "/assets/runes/perk-images/Styles/7202_Sorcery.png",
      tabClassName: runePageStylings,
    },
    {
      title: runeText("Resolve"),
      iconPath: "/assets/runes/perk-images/Styles/7203_Whimsy.png",
      tabClassName: runePageStylings,
    },
    {
      title: runeText("Inspiration"),
      iconPath: "/assets/runes/perk-images/Styles/7204_Resolve.png",
      tabClassName: runePageStylings,
    },
  ];

  // const buildPages: Dictionary<KTab> ={
  //   "Neeko":
  // }

  function setCurrentLanguageWrapper(language: string) {
    const currentLocaleAsString: string | undefined = locales[language];
    router.replace(pathname, { locale: currentLocaleAsString });
  }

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
          <div className="w-1/3 flex flex-wrap justify-center items-center text-center">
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
        <div className={`shrink flex flex-col w-full content-center flex-wrap`}>
          <div>{t("CharacterThatIPlay")}</div>
        </div>
        <div
          className={`shrink flex flex-col w-full content-center flex-wrap py-2`}
        >
          <hr className="bg-sky-50 w-75%" />
          <div className="flex py-2 ">
            <Image
              className="mx-1"
              src="/assets/heroes/Neeko_0.jpg"
              width={64}
              height={64}
              alt={""}
            ></Image>
            <Image
              className="mx-1"
              src="/assets/heroes/Yunara_0.jpg"
              width={64}
              height={64}
              alt={""}
            ></Image>
            <Image
              className="mx-1"
              src="/assets/heroes/Nidalee_0.jpg"
              width={64}
              height={64}
              alt={""}
            ></Image>
            <Image
              className="mx-1"
              src="/assets/heroes/Samira_0.jpg"
              width={64}
              height={64}
              alt={""}
            ></Image>
            <Image
              className="mx-1"
              src="/assets/heroes/Senna_0.jpg"
              width={64}
              height={64}
              alt={""}
            ></Image>
          </div>
        </div>

        {/* Rune Tabs */}
        <TabContainer
          tabs={RunePages}
          customClassName="mx-64 justify-center"
        ></TabContainer>
      </main>
    </div>
  );
}
