import Image from "next/image";
import {
  PortableText as BasePortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";
import { Prose } from "@/components/pages/Prose";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const alt = value.alt || "";
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(1200).height(675).fit("crop").url()}
            alt={alt}
            width={1200}
            height={675}
            className="h-auto w-full rounded-sm object-cover"
          />
          {value.caption ? (
            <figcaption className="mt-2 text-center text-[0.875rem] text-text-muted">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-4 text-text-primary italic">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const external = href.startsWith("http");
      return (
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    },
    code: ({ children }) => (
      <code className="rounded-sm bg-bg-secondary px-1.5 py-0.5 text-[0.9em]">
        {children}
      </code>
    ),
  },
};

export function PortableText({
  value,
  className,
}: {
  value: PortableTextBlock[];
  className?: string;
}) {
  return (
    <Prose className={className}>
      <BasePortableText value={value} components={components} />
    </Prose>
  );
}
