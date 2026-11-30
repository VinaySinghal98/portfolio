export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted font-mono">
        vinaybuilds.in · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
