import NextLink from "next/link";
import type { ComponentPropsWithoutRef } from "react";

function A({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <NextLink href={href} {...props}>
        {children}
      </NextLink>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[32rem] text-left text-sm [&_td]:border-t [&_td]:border-line [&_td]:px-4 [&_td]:py-3 [&_td]:text-neutral-300 [&_th]:bg-ink-3 [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-white" {...props} />
    </div>
  );
}

export const mdxComponents = { a: A, table: Table };
