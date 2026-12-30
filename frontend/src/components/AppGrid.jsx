import AppCard from './AppCard.jsx';

export default function AppGrid({ apps }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4">
      {apps.map((app) => <AppCard key={app.id} app={app} />)}
    </div>
  );
}
