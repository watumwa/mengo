import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import styles from "./breadcrumb.module.css";

type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav className={`${className ?? ""} ${styles.nav}`} aria-label="Breadcrumb">
      <ol className={styles.trail}>
        {trail.map((item, index) => (
          <li key={index} className={styles.item}>
            {index > 0 && <ChevronRight className={styles.separator} size={13} strokeWidth={1.65} aria-hidden="true" />}
            {index === trail.length - 1 ? (
              <span aria-current="page" className={styles.current}>{item.label}</span>
            ) : item.href ? (
              <Link href={item.href} className={styles.link}>
                {index === 0 && <House size={14} strokeWidth={1.7} aria-hidden="true" />}
                <span>{item.label}</span>
              </Link>
            ) : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
