import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="grid min-h-[80svh] place-items-center pt-24">
      <title>{`${t("title")} | BGDCARS Detailing`}</title>
      <Container className="text-center">
        <p className="font-display text-[8rem] leading-none text-accent sm:text-[12rem]">404</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">{t("title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-neutral-400">{t("text")}</p>
        <Link href="/" className={buttonClasses("primary", "lg", "mt-10")}>
          {t("home")}
        </Link>
      </Container>
    </section>
  );
}
