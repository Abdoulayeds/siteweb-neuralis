import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { expertises, type Expertise } from "@/lib/expertises";

/** Une ligne par expertise : son nom, une phrase et le lien vers sa page. */
export function ExpertiseRows({ group }: { group?: Expertise["group"] }) {
  return (
    <ul className="expertise-rows">
      {expertises.filter((expertise) => !group || expertise.group === group).map((expertise) => (
        <li key={expertise.id}>
          <Link href={`/services/${expertise.id}`}>
            <span className="expertise-row-title">{expertise.label}</span>
            <span className="expertise-row-text">{expertise.teaser}</span>
            <ArrowRight aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
