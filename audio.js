/* =========================================
   NOORY — AUDIO SYSTEM
========================================= */

window.NOORY_AUDIO = {


    muted: false,

    context: null,


    initialize() {

        try {

            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) {

                return false;

            }

            this.context = new AudioContextClass();

            return true;

        } catch (error) {

            console.warn(
                "Audio initialization failed:",
                error
            );

            return false;

        }

    },


    toggle() {

        this.muted = !this.muted;

        return this.muted;

    },


    playTone(
        frequency = 440,
        duration = 0.15,
        volume = 0.04
    ) {

        if (this.muted) {

            return;

        }

        if (!this.context) {

            this.initialize();

        }

        if (!this.context) {

            return;

        }

        if (
            this.context.state === "suspended"
        ) {

            this.context.resume();

        }

        const oscillator =
            this.context.createOscillator();

        const gain =
            this.context.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value =
            frequency;

        gain.gain.setValueAtTime(
            volume,
            this.context.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            this.context.currentTime + duration
        );

        oscillator.connect(gain);

        gain.connect(this.context.destination);

        oscillator.start();

        oscillator.stop(
            this.context.currentTime + duration
        );

    },


    clickSound() {

        this.playTone(
            520,
            0.12,
            0.025
        );

    },


    successSound() {

        this.playTone(
            660,
            0.15,
            0.035
        );

        setTimeout(() => {

            if (!this.muted) {

                this.playTone(
                    880,
                    0.2,
                    0.035
                );

            }

        }, 120);

    },


    errorSound() {

        this.playTone(
            220,
            0.18,
            0.025
        );

    }

};