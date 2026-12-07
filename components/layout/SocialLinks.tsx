import { useTranslations } from "next-intl";
import { socialIcons } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const networks = [
  { key: "instagram", label: "Instagram", url: site.social.instagram },
  { key: "tiktok", label: "TikTok", url: site.social.tiktok },
  { key: "youtube", label: "YouTube", url: site.social.youtube },
] as const;

export function SocialLinks({ className, size = 18, itemClassName }: { className?: string; size?: number; itemClassName?: string }) {
  const t = useTranslations("common");
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {networks.map((n) => {
        const Icon = socialIcons[n.key];
        return (
          <li key={n.key}>
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("socialLabel", { network: n.label })} ${t("newTab")}`}
              className={cn(
                "grid size-10 place-items-center rounded-full text-neutral-400 transition-colors hover:bg-white/5 hover:text-white",
                itemClassName,
              )}
            >
              <Icon size={size} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
