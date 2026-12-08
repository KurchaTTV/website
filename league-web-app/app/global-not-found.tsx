import { redirect } from "@/src/i18n/navitgation";
import { routing } from "@/src/i18n/routing";

export default function GlobalNotFound() {
  redirect({ href: "/", locale: routing.defaultLocale });
}
