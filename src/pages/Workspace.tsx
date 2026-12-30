import { useParams } from 'react-router-dom';

export default function Workspace() {
  const { token } = useParams();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold">Workspace</h1>
      <p className="mt-2 text-slate-600">Session token: {token}</p>
    </main>
  );
}
