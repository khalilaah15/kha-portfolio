import { Tag } from "@/components/ui/Tag";
import type { SkillGroup } from "@/types/content";

export function SkillGroupBlock({ title, skills }: SkillGroup) {
  return (
    <div className="border-t border-foreground/20 pt-3">
      <h3 className="text-card">{title}</h3>
      {skills.length > 0 ? (
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <li key={skill}>
              <Tag>{skill}</Tag>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2.5 text-small text-muted-foreground">Details to be added.</p>
      )}
    </div>
  );
}
