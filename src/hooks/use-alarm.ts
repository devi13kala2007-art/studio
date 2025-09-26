"use client";

import { useEffect, useRef } from 'react';
import * as Tone from 'tone';

export function useAlarm() {
  const synth = useRef<Tone.MonoSynth | null>(null);

  useEffect(() => {
    synth.current = new Tone.MonoSynth({
      oscillator: {
        type: 'square',
      },
      envelope: {
        attack: 0.01,
        decay: 0.2,
        sustain: 0.2,
        release: 0.2,
      },
    }).toDestination();

    return () => {
      synth.current?.dispose();
    };
  }, []);

  const play = () => {
    if (Tone.context.state !== 'running') {
      Tone.start();
    }
    
    if (synth.current) {
        const now = Tone.now()
        synth.current.triggerAttackRelease('C5', '16n', now)
        synth.current.triggerAttackRelease('G5', '16n', now + 0.2)
        synth.current.triggerAttackRelease('C5', '16n', now + 0.4)
    }
  };

  return { play };
}
