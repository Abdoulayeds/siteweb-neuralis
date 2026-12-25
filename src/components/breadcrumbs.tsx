import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, type Crumb } from "@/lib/structured-data";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Fil d’Ariane" className="breadcrumbs">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ol>
        {crumbs.map((crumb, index) => (
          <li key={crumb.path}>
            {index === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <><Link href={crumb.path}>{crumb.name}</Link><ChevronRight aria-hidden /></>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
