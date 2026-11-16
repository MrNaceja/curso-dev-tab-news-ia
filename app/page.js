const ITEMS = Array.from({ length: 16 });

function Band({ className }) {
  return (
    <div className={`band ${className}`} aria-hidden="true">
      <div className="track">
        {[0, 1].map((group) => (
          <div className="group" key={group}>
            {ITEMS.map((_, i) => (
              <span key={i}>Em construção 🚧</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Band className="band-a" />
      <Band className="band-b" />
      <div className="content">
        <h1>
          Está página atualmente encontra-se em construção no curso.dev trilha
          de IA.
        </h1>
        <a
          href="https://github.com/MrNaceja/curso-dev-tab-news-ia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver projeto no GitHub →
        </a>
      </div>
      <style>{`
        html, body { overflow: hidden; height: 100%; }
        main {
          position: relative;
          height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          box-sizing: border-box;
          background: #111;
          color: #f5f5f5;
          font-family: system-ui, sans-serif;
          text-align: center;
        }
        .band {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 250vmax;
          overflow: hidden;
          background: #f5c518;
          color: #111;
          padding: 0.6rem 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }
        .band-a { transform: translate(-50%, -50%) rotate(25deg); }
        .band-b { transform: translate(-50%, -50%) rotate(-25deg); }
        .track { display: flex; width: max-content; animation: slide 120s linear infinite; }
        .band-b .track { animation-direction: reverse; }
        .group { display: flex; flex-shrink: 0; }
        .group span {
          padding: 0 2rem;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        @keyframes slide { to { transform: translateX(-50%); } }
        .content {
          position: relative;
          z-index: 1;
          max-width: 32rem;
          padding: 2rem;
          background: #111;
          border: 2px solid #f5c518;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }
        h1 { margin: 0; font-size: 1.25rem; letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.5; }
        a { color: #f5c518; text-decoration: none; border-bottom: 1px solid transparent; }
        a:hover { border-bottom-color: #f5c518; }
      `}</style>
    </main>
  );
}
