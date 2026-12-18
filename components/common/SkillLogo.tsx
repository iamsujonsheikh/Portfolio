import Image from "next/image";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/cn";
import type { ISkills } from "@/types";

// A skill's logo image, or its Lucide icon when it has no logo.
const SkillLogo = ({
    skill,
    size,
    className,
    iconClassName,
    onDark,
}: {
    skill: Pick<ISkills, "img" | "icon" | "darkLogo">;
    /** Set on dark backgrounds so black logos stay visible */
    onDark?: boolean;
    size: number;
    className?: string;
    /** Color classes for the fallback icon */
    iconClassName?: string;
}) => {
    if (skill.img) {
        return <Image src={skill.img} alt="" width={size} height={size} className={cn("object-contain", onDark && skill.darkLogo && "invert", className)} />;
    }
    const Icon = icons[skill.icon ?? "code"];
    return <Icon aria-hidden="true" className={cn(iconClassName, className)} strokeWidth={1.75} />;
};

export default SkillLogo;
