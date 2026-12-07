import { siInstagram, siTiktok, siViber, siWhatsapp, siYoutube } from "simple-icons";

type IconProps = { className?: string; size?: number };

function make(path: string) {
  return function Icon({ className, size = 20 }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
        <path d={path} />
      </svg>
    );
  };
}

export const InstagramIcon = make(siInstagram.path);
export const TiktokIcon = make(siTiktok.path);
export const YoutubeIcon = make(siYoutube.path);
export const WhatsappIcon = make(siWhatsapp.path);
export const ViberIcon = make(siViber.path);

export const socialIcons = {
  instagram: InstagramIcon,
  tiktok: TiktokIcon,
  youtube: YoutubeIcon,
} as const;
