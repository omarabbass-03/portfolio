export default function Footer({ name }: { name: string }) {
  return (
    <footer className="footer">
      <div className="container">
        <p className="muted">
          © {new Date().getFullYear()} {name}. Built with React &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}
