import { useEffect, useRef } from 'react';

export default function MindMap({ roadmap, onError }) {
  const container = useRef(null);

  useEffect(() => {
    if (!roadmap) return;
    const element = container.current;
    let active = true;

    async function initialize() {
      try {
        const { default: MindElixir } = await import('mk-mind-elixir');
        if (!active) return;

        const mind = new MindElixir({
          el: '#map-container',
          direction: MindElixir.SIDE,
          draggable: true,
          contextMenu: true,
          toolBar: true,
          nodeMenu: true,
          keypress: true,
        });
        mind.init(structuredClone(roadmap));
        mind.scale(0.4);
      } catch (error) {
        if (active) onError(error);
      }
    }

    initialize();
    return () => {
      active = false;
      element.replaceChildren();
    };
  }, [roadmap, onError]);

  return <div id="map-container" ref={container} />;
}
