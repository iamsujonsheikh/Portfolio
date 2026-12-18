import { socialLinks, type SocialId } from "@/data/Socials";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { cn } from "@/lib/cn";

/** Brand icon for each profile in data/Socials.ts. */
export const socialIcons: Record<SocialId, typeof GithubIcon> = {
    linkedin: LinkedinIcon,
    github: GithubIcon,
    facebook: FacebookIcon,
};

interface SocialLinksProps {
    className?: string;
}

// Round icon buttons for every profile in data/Socials.ts.
const SocialLinks = ({ className }: SocialLinksProps) => {
    return (
        <ul className={cn("flex items-center gap-2", className)}>
            {socialLinks.map(({ id, name, href }) => {
                const Icon = socialIcons[id];
                return (
                    <li key={id}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            title={name}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-400 backdrop-blur-md transition-colors duration-200 hover:border-emerald-400/50 hover:text-emerald-300"
                        >
                            <Icon className="h-4 w-4" />
                        </a>
                    </li>
                );
            })}
        </ul>
    );
};

export default SocialLinks;
