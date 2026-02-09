export function Footer() {
  return (
    <footer className="py-16 px-8 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <EnsoLogo />
            <span className="text-lg tracking-wide text-foreground font-serif">
              enso
            </span>
          </div>

          <p className="text-sm text-muted-foreground">
            Built by former Asana leaders
          </p>
        </div>
      </div>
    </footer>
  );
}

function EnsoLogo() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M85 50c0 19.33-15.67 35-35 35S15 69.33 15 50s15.67-35 35-35c8 0 15.4 2.7 21.3 7.2"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        className="text-foreground"
      />
      <ellipse
        cx="71.3"
        cy="22.2"
        rx="4"
        ry="3"
        fill="currentColor"
        className="text-foreground"
        transform="rotate(-45 71.3 22.2)"
      />
    </svg>
  );
}
