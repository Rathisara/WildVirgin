import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const sourcesRef = useRef([]);
  const gainNodeRef = useRef(null);
  const birdTimerRef = useRef(null);

  const generateNoiseBuffer = (ctx) => {
    let t = 2 * ctx.sampleRate;
    let n = ctx.createBuffer(1, t, ctx.sampleRate);
    let r = n.getChannelData(0);
    let i = 0;
    for (let e = 0; e < t; e++) {
      let t = Math.random() * 2 - 1;
      r[e] = (i + .02 * t) / 1.02;
      i = r[e];
      r[e] *= 3.5;
    }
    return n;
  };

  const startAudio = () => {
    try {
      let ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;

      let noiseBuffer = generateNoiseBuffer(ctx);
      let noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = !0;

      let windFilter = ctx.createBiquadFilter();
      windFilter.type = `lowpass`;
      windFilter.frequency.setValueAtTime(300, ctx.currentTime);
      windFilter.Q.setValueAtTime(1, ctx.currentTime);

      let lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(.08, ctx.currentTime);

      let lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(120, ctx.currentTime);

      let streamLfo = ctx.createOscillator();
      streamLfo.frequency.setValueAtTime(.05, ctx.currentTime);

      let streamLfoGain = ctx.createGain();
      streamLfoGain.gain.setValueAtTime(.04, ctx.currentTime);

      let masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(.06, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(windFilter.frequency);
      streamLfo.connect(streamLfoGain);
      streamLfoGain.connect(masterGain.gain);
      noiseSource.connect(windFilter);
      windFilter.connect(masterGain);
      masterGain.connect(ctx.destination);

      noiseSource.start(0);
      lfo.start(0);
      streamLfo.start(0);
      gainNodeRef.current = masterGain;
      sourcesRef.current.push(noiseSource, lfo, streamLfo);

      let playBirdCall = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === `suspended`) return;
        let t = audioCtxRef.current.currentTime;
        let n = Math.floor(Math.random() * 3) + 2;
        let r = 800 + Math.random() * 1200;
        let i = t;
        let panner = audioCtxRef.current.createStereoPanner ? audioCtxRef.current.createStereoPanner() : null;
        if (panner) {
          panner.pan.setValueAtTime(Math.random() * 1.6 - .8, t);
        }
        for (let t = 0; t < n; t++) {
          let t = audioCtxRef.current.createOscillator();
          let n = audioCtxRef.current.createGain();
          t.type = `sine`;
          t.frequency.setValueAtTime(r, i);
          let o = Math.random() > .5 ? 1.5 : .7;
          t.frequency.exponentialRampToValueAtTime(r * o, i + .12);
          n.gain.setValueAtTime(0, i);
          n.gain.linearRampToValueAtTime(.015 + Math.random() * .01, i + .02);
          n.gain.exponentialRampToValueAtTime(1e-4, i + .12);
          if (panner) {
            t.connect(n);
            n.connect(panner);
            panner.connect(audioCtxRef.current.destination);
          } else {
            t.connect(n);
            n.connect(audioCtxRef.current.destination);
          }
          t.start(i);
          t.stop(i + .13);
          i += .15 + Math.random() * .08;
        }
      };

      let scheduleBirdCalls = () => {
        let e = 4000 + Math.random() * 8000;
        birdTimerRef.current = setTimeout(() => {
          playBirdCall();
          scheduleBirdCalls();
        }, e);
      };
      scheduleBirdCalls();
      setIsPlaying(true);
    } catch (e) {
      console.error(`Failed to start Web Audio: `, e);
    }
  };

  const stopAudio = () => {
    if (birdTimerRef.current) {
      clearTimeout(birdTimerRef.current);
    }
    sourcesRef.current.forEach((e) => {
      try {
        e.stop();
      } catch (t) {}
    });
    sourcesRef.current = [];
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch (e) {}
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-charcoal/90 border border-gold/30 hover:border-gold/70 backdrop-blur-md px-4 py-3 rounded-full shadow-2xl transition-all duration-300 group">
      {isPlaying && (
        <div className="flex items-end space-x-[2px] h-3 w-4 pb-[2px]">
          <div className="w-[2px] bg-gold rounded-full animate-bounce h-full" style={{ animationDelay: `0.1s`, animationDuration: `0.8s` }} />
          <div className="w-[2px] bg-gold rounded-full animate-bounce h-2/3" style={{ animationDelay: `0.3s`, animationDuration: `0.6s` }} />
          <div className="w-[2px] bg-gold rounded-full animate-bounce h-1/2" style={{ animationDelay: `0.2s`, animationDuration: `0.7s` }} />
          <div className="w-[2px] bg-gold rounded-full animate-bounce h-4/5" style={{ animationDelay: `0.4s`, animationDuration: `0.5s` }} />
        </div>
      )}
      <button
        onClick={() => { isPlaying ? stopAudio() : startAudio(); }}
        className="flex items-center space-x-2 text-xs font-serif-cinzel tracking-wider text-beige hover:text-gold uppercase transition-colors focus:outline-none"
        aria-label="Toggle Forest Ambience"
      >
        <span>{isPlaying ? 'Mute Forest' : 'Explore Forest Sound'}</span>
        {isPlaying ? (
          <Volume2 size={16} className="text-gold" />
        ) : (
          <VolumeX size={16} className="text-beige/60" />
        )}
      </button>
    </div>
  );
}
