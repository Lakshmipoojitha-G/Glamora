// Zero-dependency browser Web Audio sound synthesis for Glamora

class SoundManager {
    private ctx: AudioContext | null = null;
    private isMuted: boolean = false;

    constructor() {
        try {
            const saved = localStorage.getItem("glamora-sound-muted");
            this.isMuted = saved === "true";
        } catch {
            this.isMuted = false;
        }
    }

    private getContext(): AudioContext | null {
        if (typeof window === "undefined") return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    }

    public get muted(): boolean {
        return this.isMuted;
    }

    public toggleMute(): boolean {
        this.isMuted = !this.isMuted;
        try {
            localStorage.setItem("glamora-sound-muted", String(this.isMuted));
        } catch {}
        return this.isMuted;
    }

    // Sparkle chime when styling or equipping an accessory
    public playSparkle() {
        if (this.isMuted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const freqs = [587.33, 659.25, 880.0, 987.77, 1174.66, 1318.51]; // D, E, A, B, D6, E6
        freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + i * 0.045);

            gain.gain.setValueAtTime(0.001, now + i * 0.045);
            gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.045 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.28);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now + i * 0.045);
            osc.stop(now + i * 0.045 + 0.3);
        });
    }

    // Soft bubble pop for selections
    public playPop() {
        if (this.isMuted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.06);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.09);
    }

    // Camera snapshot click
    public playCamera() {
        if (this.isMuted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        // Mechanical click
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.06);

        // Second shutter click
        setTimeout(() => {
            const now2 = ctx.currentTime;
            const osc2 = ctx.createOscillator();
            const gain2 = ctx.createGain();

            osc2.type = "triangle";
            osc2.frequency.setValueAtTime(900, now2);
            osc2.frequency.exponentialRampToValueAtTime(80, now2 + 0.05);

            gain2.gain.setValueAtTime(0.2, now2);
            gain2.gain.exponentialRampToValueAtTime(0.001, now2 + 0.06);

            osc2.connect(gain2);
            gain2.connect(ctx.destination);

            osc2.start(now2);
            osc2.stop(now2 + 0.07);
        }, 90);
    }

    // Triumphant magical fanfare
    public playFanfare() {
        if (this.isMuted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const chord = [523.25, 659.25, 783.99, 1046.5]; // C, E, G, C6
        chord.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);

            gain.gain.setValueAtTime(0.001, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.08 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.6);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.65);
        });
    }
}

export const sounds = new SoundManager();
