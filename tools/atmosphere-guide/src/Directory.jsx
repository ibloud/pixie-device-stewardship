import {useState} from 'react';
import {ArrowUpRight, BookOpen, Broadcast, Butterfly, CalendarBlank, Compass, Fingerprint, Globe, Newspaper, Palette, PenNib, Planet, ShieldCheck, Sparkle, Users} from '@phosphor-icons/react';

const paths = [
  [Palette, 'Create', 'Make and publish a story', '#publish-with-purpose'],
  [BookOpen, 'Learn', 'Practice a new skill', 'https://loptrlab.com/training/'],
  [Users, 'Collaborate', 'Try the internal brief pilot', '#creative-briefs'],
  [Fingerprint, 'Identity', 'Understand your account', '#identity'],
  [Compass, 'Discover', 'Browse apps and tools', '#apps'],
  [ShieldCheck, 'Independence', 'Explore the self-hosting kit', 'https://github.com/ibloud/pixie-device-stewardship/tree/main/tools/atmosphere-guide/pds-kit']
];

const apps = [
  [Butterfly, 'Bluesky', 'Social', 'Follow public conversations and find feeds.', 'https://bsky.app/', 'Bluesky Social', 'Account to post'],
  [Planet, 'Eurosky', 'Identity', 'Explore an account provider and its app catalog.', 'https://portal.eurosky.tech/', 'Eurosky', 'Public portal'],
  [Newspaper, 'Leaflet', 'Publishing', 'Read independent publications and start a newsletter.', 'https://about.leaflet.pub/', 'Leaflet', 'Account to publish'],
  [PenNib, 'pckt', 'Publishing', 'Write and share long-form posts.', 'https://pckt.blog/', 'pckt', 'Account to publish'],
  [Broadcast, 'Streamplace', 'Social', 'Explore live video from independent creators.', 'https://stream.place/', 'Streamplace', 'Account to broadcast'],
  [CalendarBlank, 'Smoke Signal', 'Social', 'Discover events and manage invitations.', 'https://smokesignal.events/', 'Smoke Signal', 'Account to RSVP'],
  [Sparkle, 'PIXIE', 'Studio', 'Rehearse a creative handoff in a simulation.', 'https://ibloud.github.io/pixie-device-stewardship/', 'Loptr Lab', 'Free demo · No login'],
  [Globe, 'Loptr Lab projects', 'Studio', 'Explore games, stories and studio work.', 'https://ibloud.github.io/ecosystem/', 'Loptr Lab', 'Free directory · No login']
];

export function Directory() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All');
  const matches = apps.filter(([,name,group,description,,provider]) =>
    (topic === 'All' || group === topic) &&
    [name, group, description, provider].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <section aria-label="Explore the ecosystem" className="portal-grid">
      {paths.map(([Icon,label,description,url]) =>
        <a key={label} href={url}><Icon aria-hidden="true" size={28} weight="duotone"/>
          <span><strong>{label}</strong>{description}</span><ArrowUpRight aria-hidden="true" size={18}/></a>)}
    </section>
    <section className="directory" aria-labelledby="apps">
      <p className="eyebrow">Featured directory</p>
      <h2 id="apps" tabIndex={-1}>Find an app for your next project</h2>
      <div className="app-controls">
        <label>Search apps<input type="search" placeholder="Name, provider or activity" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label>Category<select value={topic} onChange={e=>setTopic(e.target.value)}>
          {['All', ...new Set(apps.map(app=>app[2]))].map(name=><option key={name}>{name}</option>)}
        </select></label>
        <button type="button" onClick={()=>{setQuery(''); setTopic('All');}}>Reset</button>
      </div>
      <p role="status">{matches.length ? `${matches.length} of ${apps.length} shown` : 'No matches. Try another search or reset the filters.'}</p>
      <div className="app-grid">
        {matches.map(([Icon,name,group,description,url,provider,access]) =>
          <article key={name}>
            <Icon aria-hidden="true" size={32} weight="duotone"/>
            <h3><a href={url}>{name} ↗</a></h3><p>{description}</p>
            <small>{provider} · {group}<br/>{access}</small>
            <details><summary aria-label={`Cost and accessibility for ${name}`}>Cost and accessibility</summary>
              <p>{group==='Studio' ? 'Free to explore.' : 'Check current fees with the provider before joining.'} Accessibility unverified. Check keyboard and screen reader support for your task.</p>
            </details>
          </article>)}
      </div>
    </section>
  </>;
}
