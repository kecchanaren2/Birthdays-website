import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { motion } from 'motion/react';

// ============================================================
// 🎵 CARA PAKAI MUSIK SENDIRI:
// ============================================================
// Bisa pakai YouTube URL atau direct audio URL:
// - YouTube:  "https://youtu.be/xxxxx" atau "https://www.youtube.com/watch?v=xxxxx"
// Kalau CUSTOM_MUSIC_URL kosong, akan pakai musik synthesizer bawaan
const CUSTOM_MUSIC_URL = "https://youtu.be/w2BmYZkODlg?si=nfWqnfjI439MLaKg";

// Helper: Extract YouTube video ID from various URL formats
function getYouTubeVideoId(url) {
  const patterns = [
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

const youtubeVideoId = CUSTOM_MUSIC_URL ? getYouTubeVideoId(CUSTOM_MUSIC_URL) : null;
const isYouTubeSource = !!youtubeVideoId;

// Musical scales and chords for romantic ambient music
const NOTE_FREQUENCIES = {
  'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61,
  'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
  'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
  'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46,
  'G5': 783.99, 'A5': 880.00,
};

const CHORD_PROGRESSIONS = [
  [['C4', 'E4', 'G4'], ['G3', 'B3', 'D4'], ['A3', 'C4', 'E4'], ['F3', 'A3', 'C4']],
  [['F3', 'A3', 'C4'], ['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['G3', 'B3', 'D4']],
  [['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4']],
];

const MELODY_PATTERNS = [
  ['E5', 'D5', 'C5', 'D5', 'E5', 'E5', 'E5', 'D5'],
  ['D5', 'D5', 'D5', 'E5', 'G5', 'G5', 'E5', 'D5'],
  ['C5', 'D5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5'],
  ['E5', 'G5', 'A5', 'G5', 'E5', 'D5', 'C5', 'D5'],
];

class RomanticSynthesizer {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timeoutIds = [];
    this.currentProgression = 0;
    this.currentMelody = 0;
  }

  init() {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 0.01;
      this.masterGain.connect(this.audioContext.destination);
    }
  }

  setVolume(vol) {
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(vol / 100, this.audioContext.currentTime, 0.1);
    }
  }

  playNote(freq, startTime, duration, type = 'sine', gainValue = 0.15) {
    if (!this.audioContext || !this.masterGain) return;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.15);
    gain.gain.setValueAtTime(gainValue, startTime + duration - 0.3);
    gain.gain.linearRampToValueAtTime(0, startTime + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  playPadChord(notes, startTime, duration) {
    notes.forEach((note) => {
      const freq = NOTE_FREQUENCIES[note];
      if (freq) {
        this.playNote(freq, startTime, duration, 'sine', 0.12);
        this.playNote(freq * 1.002, startTime, duration, 'triangle', 0.05);
      }
    });
  }

  playMelodyNote(note, startTime, duration) {
    const freq = NOTE_FREQUENCIES[note];
    if (freq) {
      this.playNote(freq, startTime, duration * 0.8, 'sine', 0.2);
      this.playNote(freq * 2, startTime, duration * 0.4, 'sine', 0.04);
    }
  }

  playSection() {
    if (!this.audioContext || !this.isPlaying) return;
    const now = this.audioContext.currentTime;
    const progression = CHORD_PROGRESSIONS[this.currentProgression % CHORD_PROGRESSIONS.length];
    const melody = MELODY_PATTERNS[this.currentMelody % MELODY_PATTERNS.length];
    const chordDuration = 3.2;
    const melodyNoteDuration = chordDuration / 2;
    progression.forEach((chord, i) => {
      this.playPadChord(chord, now + i * chordDuration, chordDuration + 0.5);
    });
    melody.forEach((note, i) => {
      this.playMelodyNote(note, now + i * melodyNoteDuration + 0.1, melodyNoteDuration);
    });
    const sectionDuration = progression.length * chordDuration;
    const tid = window.setTimeout(() => {
      this.currentProgression++;
      this.currentMelody++;
      if (this.isPlaying) this.playSection();
    }, sectionDuration * 1000);
    this.timeoutIds.push(tid);
  }

  play() {
    this.init();
    if (this.audioContext?.state === 'suspended') this.audioContext.resume();
    this.isPlaying = true;
    this.playSection();
  }

  pause() {
    this.isPlaying = false;
    this.timeoutIds.forEach(id => clearTimeout(id));
    this.timeoutIds = [];
  }

  destroy() {
    this.pause();
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(isYouTubeSource ? 5 : 1);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [musicSource, setMusicSource] = useState(
    isYouTubeSource ? 'youtube' : CUSTOM_MUSIC_URL ? 'audio' : 'synth'
  );
  const [ytReady, setYtReady] = useState(false);

  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytContainerRef = useRef(null);

  // Initialize synth (as fallback)
  useEffect(() => {
    synthRef.current = new RomanticSynthesizer();
    return () => { synthRef.current?.destroy(); };
  }, []);

  // Load YouTube IFrame API
  useEffect(() => {
    if (!isYouTubeSource) return;

    const loadYTApi = () => {
      if (window.YT && window.YT.Player) {
        createPlayer();
        return;
      }
      // Load the IFrame API script
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode?.insertBefore(tag, firstScript);

      window.onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
    };

    const createPlayer = () => {
      if (!ytContainerRef.current || ytPlayerRef.current) return;

      // Create a child div for the player
      const playerDiv = document.createElement('div');
      playerDiv.id = 'yt-music-player';
      ytContainerRef.current.appendChild(playerDiv);

      ytPlayerRef.current = new window.YT.Player('yt-music-player', {
        videoId: youtubeVideoId,
        height: '0',
        width: '0',
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: youtubeVideoId, // Required for loop to work
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volume);
            setYtReady(true);
          },
          onStateChange: (event) => {
            // If video ended and loop didn't work, replay
            if (event.data === window.YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          },
          onError: () => {
            console.log('YouTube player error, falling back to synthesizer');
            setMusicSource('synth');
          },
        },
      });
    };

    loadYTApi();

    return () => {
      if (ytPlayerRef.current) {
        try { ytPlayerRef.current.destroy(); } catch { }
        ytPlayerRef.current = null;
      }
    };
  }, []);

  // Autoplay attempt after YouTube is ready
  useEffect(() => {
    if (musicSource === 'youtube' && ytReady) {
      const timer = setTimeout(() => {
        try {
          ytPlayerRef.current?.setVolume(volume);
          ytPlayerRef.current?.playVideo();
          setIsPlaying(true);
        } catch {
          console.log('YT autoplay prevented');
        }
      }, 800);
      return () => clearTimeout(timer);
    } else if (musicSource === 'synth') {
      const timer = setTimeout(() => {
        try {
          synthRef.current?.setVolume(volume);
          synthRef.current?.play();
          setIsPlaying(true);
        } catch { }
      }, 800);
      return () => clearTimeout(timer);
    } else if (musicSource === 'audio') {
      const timer = setTimeout(async () => {
        try {
          if (audioRef.current) {
            audioRef.current.volume = volume / 100;
            await audioRef.current.play();
            setIsPlaying(true);
          }
        } catch { }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [ytReady, musicSource]);

  // Update volume across all sources
  useEffect(() => {
    if (ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.setVolume(volume);
    }
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
    if (synthRef.current) {
      synthRef.current.setVolume(volume);
    }
  }, [volume, ytReady]);

  const togglePlay = () => {
    if (musicSource === 'youtube' && ytPlayerRef.current) {
      if (isPlaying) {
        ytPlayerRef.current.pauseVideo();
      } else {
        ytPlayerRef.current.setVolume(volume);
        ytPlayerRef.current.playVideo();
      }
    } else if (musicSource === 'audio' && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          setMusicSource('synth');
          synthRef.current?.setVolume(volume);
          synthRef.current?.play();
        });
      }
    } else if (synthRef.current) {
      if (isPlaying) {
        synthRef.current.pause();
      } else {
        synthRef.current.setVolume(volume);
        synthRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    if (ytPlayerRef.current && ytReady) {
      newMuted ? ytPlayerRef.current.mute() : ytPlayerRef.current.unMute();
    }
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }
    if (synthRef.current) {
      synthRef.current.setVolume(newMuted ? 0 : volume);
    }
    setIsMuted(newMuted);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (newVolume === 0) {
      setIsMuted(true);
      if (ytPlayerRef.current) ytPlayerRef.current.mute();
      if (audioRef.current) audioRef.current.muted = true;
      if (synthRef.current) synthRef.current.setVolume(0);
    } else if (isMuted) {
      setIsMuted(false);
      if (ytPlayerRef.current) ytPlayerRef.current.unMute();
      if (audioRef.current) audioRef.current.muted = false;
    }
  };

  const sourceLabel = musicSource === 'youtube' ? 'YouTube' : musicSource === 'audio' ? 'Audio' : 'Synth';

  return (
    <>
      {/* Hidden YouTube player container */}
      {isYouTubeSource && (
        <div
          ref={ytContainerRef}
          className="fixed -top-[9999px] -left-[9999px] w-0 h-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Custom Audio Element (only for non-YouTube URLs) */}
      {CUSTOM_MUSIC_URL && !isYouTubeSource && (
        <audio ref={audioRef} loop preload="auto">
          <source src={CUSTOM_MUSIC_URL} type="audio/mpeg" />
        </audio>
      )}

      {/* Floating Music Controls */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-full shadow-2xl p-1">
          <div className="bg-white/95 backdrop-blur-sm rounded-full p-2.5 flex items-center gap-2.5">
            {/* Play/Pause Button */}
            <button
              onClick={togglePlay}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full p-2.5 transition-all hover:scale-110 active:scale-95 shadow-lg"
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" fill="white" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" fill="white" />
              )}
            </button>

            {/* Source indicator */}
            <div className="flex items-center gap-1 px-1">
              <Music className="w-3 h-3 text-purple-400" />
              <span className="text-[10px] text-purple-400 hidden sm:inline">
                {sourceLabel}
              </span>
            </div>

            {/* Volume Control Group */}
            <div
              className="relative flex items-center gap-1.5"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              {/* Mute Button */}
              <button
                onClick={toggleMute}
                className="text-gray-500 hover:text-pink-500 transition-colors hover:scale-110 active:scale-95"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              {/* Volume Slider */}
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{
                  width: showVolumeSlider ? 100 : 0,
                  opacity: showVolumeSlider ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-2 px-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-1.5 bg-gray-300 rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:w-3
                      [&::-webkit-slider-thumb]:h-3
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-gradient-to-r
                      [&::-webkit-slider-thumb]:from-pink-500
                      [&::-webkit-slider-thumb]:to-purple-500
                      [&::-webkit-slider-thumb]:cursor-pointer
                      [&::-webkit-slider-thumb]:hover:scale-110
                      [&::-webkit-slider-thumb]:transition-transform
                      [&::-moz-range-thumb]:w-3
                      [&::-moz-range-thumb]:h-3
                      [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-gradient-to-r
                      [&::-moz-range-thumb]:from-pink-500
                      [&::-moz-range-thumb]:to-purple-500
                      [&::-moz-range-thumb]:border-0
                      [&::-moz-range-thumb]:cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, rgb(236, 72, 153) 0%, rgb(168, 85, 247) ${volume}%, rgb(209, 213, 219) ${volume}%, rgb(209, 213, 219) 100%)`,
                    }}
                  />
                  <span className="text-xs text-gray-500 min-w-[2rem]">
                    {volume}%
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Music Note Animation */}
            {isPlaying && (
              <motion.div
                animate={{
                  y: [0, -4, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="text-lg"
              >
                🎵
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
