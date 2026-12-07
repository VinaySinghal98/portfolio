export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-5 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
      <p className="text-sm text-muted font-mono">
        vinaybuilds.in · {new Date().getFullYear()}
      </p>
      <p className="text-xs text-muted/60">
        Built with Next.js
      </p>
    </footer>
  );
}
