import React from "react";

type TermsLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function TermsLink({ className, ...props }: TermsLinkProps) {
  return (
    <a className={className} href="/terms" {...props}>
      Terms & Conditions
    </a>
  );
}
