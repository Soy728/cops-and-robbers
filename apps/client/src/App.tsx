import { GameCanvas } from './game/GameCanvas';
import { ControlsGuide } from './ui/hud/ControlsGuide';

export function App() {
  return (
    <main className="relative h-dvh bg-orange-100">
      <GameCanvas />
      <header className="pointer-events-none absolute left-6 top-6">
        <h1 className="text-3xl font-black tracking-tight text-blue-900">
          경찰과 도둑
        </h1>
      </header>
      <ControlsGuide />
    </main>
  );
}
