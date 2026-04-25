import React from "react";

type PrivacyLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function PrivacyLink({ className, ...props }: PrivacyLinkProps) {
  return (
    <a className={className} href="/terms" {...props}>
      Privacy Policy
    </a>
  );
}
