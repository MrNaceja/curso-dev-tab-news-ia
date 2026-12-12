const ITEMS = Array.from({ length: 16 }, (_, i) => i);
const GROUPS = [0, 1];

function Band({ className }) {
  return (
    <div className={`band ${className}`} aria-hidden="true">
      <div className="track">
        {GROUPS.map((group) => (
          <div className="group" key={group}>
            {ITEMS.map((item) => (
              <span key={item}>Em construção 🚧</span>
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
          Esta página atualmente encontra-se em construção no curso.dev trilha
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
    </main>
  );
}
