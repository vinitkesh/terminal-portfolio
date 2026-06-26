/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';

const BOOT_LINES = [
  { time: '0.000', status: ' OK ', text: 'Booting VinitOS portfolio kernel 6.8.9' },
  { time: '0.184', status: ' OK ', text: 'Detected virtual CPU and 8192 MB memory' },
  { time: '0.421', status: ' OK ', text: 'Mounted /portfolio filesystem' },
  { time: '0.706', status: ' OK ', text: 'Loaded developer profile and project index' },
  { time: '1.012', status: ' OK ', text: 'Started experience.service' },
  { time: '1.338', status: ' OK ', text: 'Started projects.service' },
  { time: '1.691', status: ' OK ', text: 'Initialized terminal and window manager' },
  { time: '2.044', status: ' OK ', text: 'Network links ready' },
  { time: '2.317', status: 'DONE', text: 'Reached graphical.target' },
];

const BootScreen = ({ onComplete }) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [phase, setPhase] = useState('booting');

  useEffect(() => {
    const timers = [];

    // Check if the user prefers reduced motion and adjust the line delay accordingly
    // This is important for accessibility, as some users may experience discomfort with animations.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lineDelay = prefersReducedMotion ? 0 : 230;

    BOOT_LINES.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(index + 1);
        }, index * lineDelay)
      );
    });

    const sequenceEnd = prefersReducedMotion ? 100 : BOOT_LINES.length * lineDelay;

    timers.push(
      window.setTimeout(() => {
        setPhase('ready');
      }, sequenceEnd)
    );

    timers.push(
      window.setTimeout(() => {
        setPhase('exiting');
      }, sequenceEnd + 1500)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, sequenceEnd + 2000)
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [onComplete]);

  const progress = Math.round((visibleLines / BOOT_LINES.length) * 100);

  return (
    <div
      className={`fixed inset-0 z-[10000] flex min-h-screen flex-col bg-[#05070a] px-5 py-8 text-gray-300 transition-opacity duration-500 sm:px-10 md:px-16 ${
        phase === 'exiting' ? 'opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="mono-font mx-auto flex w-full max-w-5xl flex-1 flex-col">
        <header className="border-b border-gray-800 pb-4 text-xs text-gray-500 sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-gray-200">VINIT/OS BOOT MANAGER</span>
            <span>UEFI 2.10</span>
          </div>
          <p className="mt-1">Loading portfolio environment...</p>
        </header>

        <div className="flex-1 py-6 text-[11px] leading-6 sm:text-sm sm:leading-7">
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <div key={line.time} className="flex items-start">
              <span className="hidden w-16 shrink-0 text-gray-600 sm:inline">[{line.time}]</span>
              <span
                className={`mr-3 shrink-0 font-semibold ${
                  line.status === 'DONE' ? 'text-yellow-300' : 'text-emerald-400'
                }`}
              >
                [{line.status}]
              </span>
              <span>{line.text}</span>
            </div>
          ))}

          {phase === 'booting' && (
            <div className="mt-1 flex items-center text-gray-500">
              <span className="mr-2 text-emerald-400">&gt;</span>
              <span>starting services</span>
              <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-gray-500" />
            </div>
          )}

          {phase !== 'booting' && (
            <div className="mt-5 flex items-center gap-4">
              <div className="h-20 w-28 overflow-hidden border border-gray-700 bg-black sm:h-24 sm:w-32">
                <img
                  src="/neon-cat-cute.gif"
                  alt="Neon cat starting the portfolio"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-white">Starting graphical interface...</p>
                <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                  desktop companion loaded
                </p>
              </div>
            </div>
          )}
        </div>

        <footer className="pb-2">
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase text-gray-500 sm:text-xs">
            <span>System initialization</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-gray-900">
            <div
              className="h-full bg-emerald-400 transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default BootScreen;
