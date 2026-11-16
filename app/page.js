export default function Home() {
  return (
    <main
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1 className="spin" style={{ fontSize: "12rem", margin: 0 }}>
        IA
      </h1>
      <style>{`
        .spin { animation: spin 8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </main>
  );
}
