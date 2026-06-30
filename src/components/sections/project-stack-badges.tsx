import { resolveProjectStack } from "@/lib/skills";
import { SkillBadge } from "@/components/ui/skill-badge";

type ProjectStackBadgesProps = {
  stack: string[];
  className?: string;
};

export function ProjectStackBadges({ stack, className }: ProjectStackBadgesProps) {
  const skills = resolveProjectStack(stack);

  return (
    <div className={className}>
      {skills.map((skill) => (
        <SkillBadge
          key={skill.name}
          skill={skill}
          className="cursor-default hover:border-accent/20 hover:shadow-none active:scale-100"
        />
      ))}
    </div>
  );
}
