"use client";

import Link from "next/link";

const arrowIcon = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M1 7H13M13 7L7 1M13 7L7 13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type ThmButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "dark" | "outline";
  onClick?: () => void;
  type?: "button" | "submit";
};

const ThmButton = ({
  href,
  children,
  className = "",
  variant = "primary",
  onClick,
  type = "button",
}: ThmButtonProps) => {
  const classes = `thm-btn thm-btn-${variant} ${className}`.trim();

  const content = (
    <>
      <span className="thm-btn-bg" aria-hidden />
      <span className="thm-btn-wave" aria-hidden />
      <span className="thm-btn-inner">
        <span className="thm-btn-text">{children}</span>
        <span className="thm-btn-icon">{arrowIcon}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export default ThmButton;
