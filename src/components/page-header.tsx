import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type PageHeaderProps = {
  title: string;
  /** Page label shown in the breadcrumb. */
  breadcrumb: string;
  image: StaticImageData;
};

/** Banner with photo, blue overlay and title used on inner pages. */
export function PageHeader({ title, breadcrumb, image }: PageHeaderProps) {
  return (
    <div className="relative isolate flex min-h-64 flex-col items-center justify-center gap-2 px-6 py-12 text-center text-white">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-brand-blue/60 to-brand-blue-dark/85" />
      <nav aria-label="Trilha de navegação">
        <ol className="flex gap-3">
          <li>
            <Link href="/" className="hover:underline">
              Início
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li aria-current="page">{breadcrumb}</li>
        </ol>
      </nav>
      <h1 className="text-5xl leading-tight font-semibold md:text-6xl">{title}</h1>
    </div>
  );
}
