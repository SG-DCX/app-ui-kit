import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, type MouseEvent } from 'react';
import { ConnectionScreen } from '@/components/screens/ConnectionScreen';
import { CONNECTION_INSPECTIONS, CONNECTION_SCENARIOS, type ConnectionScenario } from '@/components/screens/connection-inspector-data';
import { LibappButton } from '@/components/ui/LibappButton';
import { LibappButtonLink } from '@/components/ui/LibappButtonLink';

const TITLE = 'Connexion — Simulation Inspecteur dev | App-UI-kit';
const DESCRIPTION = 'Simulation interactive des cas de connexion et des fiches de fonctionnement LibApp pour le relais aux développeurs.';
export const Route = createFileRoute('/maquettes/connexion-inspecteur')({
  head: () => ({ meta: [{ title: TITLE }, { name: 'description', content: DESCRIPTION }, { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: ConnectionInspector,
});

function ConnectionInspector() {
  const [inspect, setInspect] = useState(true);
  const [scenario, setScenario] = useState<ConnectionScenario>('initial');
  const [selected, setSelected] = useState('identifier');
  const [replay, setReplay] = useState(0);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const current = CONNECTION_SCENARIOS[scenario];
  const detail = CONNECTION_INSPECTIONS.find(item => item.id === selected) ?? CONNECTION_INSPECTIONS[0];
  if (!detail) return null;
  const changeScenario = (value: ConnectionScenario) => { setScenario(value); setReplay(value => value + 1); setSuccess(false); };
  const select = (value: string) => { setSelected(value); setCopied(false); };
  const capture = (event: MouseEvent<HTMLDivElement>) => {
    if (!inspect || !(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('[data-inspect]');
    const id = target?.dataset['inspect'] ?? (event.target.closest('header') ? 'header' : null);
    if (id) { event.preventDefault(); event.stopPropagation(); select(id); }
  };
  return (
    <main className="dev-inspector">
      <header className="dev-inspector-heading">
        <Link to="/">← Accueil du kit</Link>
        <p className="dev-eyebrow">RELAIS DESIGN → DÉVELOPPEMENT</p>
        <h1>Connexion <span>· Simulation</span></h1>
        <p>Prototype sur données fictives · aucune connexion bancaire réelle.</p>
        <div className="dev-mode" role="group" aria-label="Mode de consultation">
          <LibappButton size="sm" variant={!inspect ? 'primary' : 'secondary'} aria-pressed={!inspect} onClick={() => setInspect(false)}>Aperçu</LibappButton>
          <LibappButton variant={inspect ? 'primary' : 'secondary'} aria-pressed={inspect} onClick={() => setInspect(true)}>Inspecteur dev</LibappButton>
        </div>
      </header>
      <section className="dev-scenarios" aria-labelledby="scenario-title">
        <h2 id="scenario-title">Cas d’usage</h2>
        <div className="dev-scenario-options" role="group" aria-label="Cas de connexion">
          {Object.entries(CONNECTION_SCENARIOS).map(([id, item]) => <LibappButtonLink key={id} label={item.label} aria-pressed={scenario === id} onClick={() => changeScenario(id as ConnectionScenario)} />)}
          <LibappButtonLink label="Rejouer le cas" onClick={() => changeScenario(scenario)} />
        </div>
        <p role="status">{current.explanation}</p>
      </section>
      <div className={`dev-inspector-layout ${inspect ? '' : 'dev-preview-layout'}`}>
        <section className="dev-phone-column" aria-label="Maquette de Connexion">
          <p className="dev-phone-caption">Écran à venir — pas encore développé</p>
          {success && <p className="dev-success" role="status">Format accepté : le prototype ouvrirait l’accueil. Aucune session n’a été créée.</p>}
          <div className="dev-phone" data-inspecting={inspect} data-selection={selected} onClickCapture={capture}>
            <ConnectionScreen key={`${scenario}-${replay}`} initialState={current} onSuccess={() => setSuccess(true)} />
          </div>
          <Link to="/maquettes/connexion" className="dev-original-link">Ouvrir la maquette sans annotations →</Link>
        </section>
        {inspect && <aside className="dev-details" aria-label="Spécifications de l’élément">
          <h2>Éléments à inspecter</h2>
          <nav className="dev-element-list" aria-label="Éléments de Connexion">
            {CONNECTION_INSPECTIONS.map(item => <LibappButtonLink key={item.id} label={`${item.number}. ${item.label}`} aria-pressed={selected === item.id} onClick={() => select(item.id)} />)}
          </nav>
          <section className="dev-specification" aria-labelledby="element-title">
            <p className="dev-eyebrow">ÉLÉMENT {detail.number} / 7</p>
            <h2 id="element-title">{detail.label}</h2>
            <p className="dev-component-name">{detail.component}</p>
            <h3>À prévoir côté natif</h3>
            <p>{detail.delivery}</p>
            <h3>Fonctionnement et règles</h3>
            <ul>{detail.rules.map(rule => <li key={rule}>{rule}</li>)}</ul>
            <h3>Accessibilité</h3>
            <p>{detail.accessibility}</p>
            <div className="dev-code-heading"><h3>Piste React Native</h3><LibappButtonLink label={copied ? 'Copié' : 'Copier'} onClick={() => {
              void navigator.clipboard.writeText(detail.native).then(() => setCopied(true)).catch(() => setCopied(false));
            }} /></div>
            <p className="dev-code-note">Extrait indicatif à adapter, non exécuté ni testé en natif. Les composants cités sont à implémenter.</p>
            <pre><code>{detail.native}</code></pre>
            <p role="status">{copied ? 'Extrait copié.' : ''}</p>
          </section>
        </aside>}
      </div>
    </main>
  );
}