const Footer = () => {
  return (
    <footer className="px-6 md:px-12 py-12 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-heading text-lg font-bold tracking-widest text-foreground">
          SYNTRIX<span className="text-primary">.</span>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          © 2026 SYNTRIX LABS. Engineering Intelligence Into Motion.
        </p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Careers"].map((link) => (
            <a key={link} href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
