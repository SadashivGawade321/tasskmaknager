export function PageWrapper({ children }) {
  return (
    <main className="page-content animate-fade-in">
      {children}
    </main>
  );
}
