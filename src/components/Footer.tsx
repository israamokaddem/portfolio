export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5">
      <div className="container-lg py-8 text-center text-sm text-textDim">
        © {new Date().getFullYear()} Isra Mokaddem — Conçu avec 💙 et du code.
      </div>
    </footer>
  );
}
