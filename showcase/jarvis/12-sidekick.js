// The chosen sidekick: the LED matrix dither blob, without the drips, with the agent layer on top.
Aladin.register(Aladin.ditherKit({
  id: 'sidekick', label: 'Sidekick', matrix: true, pixel: 1.3, glow: 0.55, speed: 80,
  pal: [[12, 8, 22], [92, 52, 10], [212, 146, 38], [255, 211, 110], [255, 246, 222]],
  plugin: (kit) => Aladin.agentPlugin?.(kit) ?? null,
}));
