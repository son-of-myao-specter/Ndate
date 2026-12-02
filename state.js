/* =========================================
   NOORY — STATE MANAGEMENT
========================================= */

window.NOORY_STATE = {

    STORAGE_KEY: "NOORY_STORY_DATA_V1",

    memoryStorage: {},

    getStorage() {
        try {
            const storage = window.localStorage;
            // Accessing the property can succeed while storage methods are blocked.
            storage.getItem("__noory_storage_probe__");
            return storage;
        } catch (error) {
            // Some local-file / private browser contexts deny localStorage access.
            // Keep the experience usable for the current session in that case.
            return {
                getItem: key => Object.prototype.hasOwnProperty.call(this.memoryStorage, key)
                    ? this.memoryStorage[key] : null,
                setItem: (key, value) => { this.memoryStorage[key] = String(value); },
                removeItem: key => { delete this.memoryStorage[key]; }
            };
        }
    },

    defaultState: {

        currentScene: "opening",

        history: [],

        answers: {},

        selections: {},

        completedScenes: [],

        started: false,

        muted: false,

        lastUpdated: null

    },


    getDefaultState() {

        return JSON.parse(
            JSON.stringify(this.defaultState)
        );

    },


    load() {

        try {

            const storage = this.getStorage();
            const savedData = storage.getItem(this.STORAGE_KEY);

            if (!savedData) {

                return this.getDefaultState();

            }

            const parsed = JSON.parse(savedData);

            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                return this.getDefaultState();
            }

            const normalized = {
                ...this.getDefaultState(),
                ...parsed
            };

            normalized.history = Array.isArray(normalized.history) ? normalized.history : [];
            normalized.answers = normalized.answers && typeof normalized.answers === "object" && !Array.isArray(normalized.answers) ? normalized.answers : {};
            normalized.selections = normalized.selections && typeof normalized.selections === "object" && !Array.isArray(normalized.selections) ? normalized.selections : {};
            normalized.completedScenes = Array.isArray(normalized.completedScenes) ? normalized.completedScenes : [];
            normalized.started = Boolean(normalized.started);
            normalized.muted = Boolean(normalized.muted);

            return normalized;

        } catch (error) {

            console.error(
                "NOORY state loading error:",
                error
            );

            return this.getDefaultState();

        }

    },


    save(state) {

        try {

            state.lastUpdated = new Date().toISOString();

            const storage = this.getStorage();
            storage.setItem(this.STORAGE_KEY, JSON.stringify(state));

            return true;

        } catch (error) {

            console.error(
                "NOORY state saving error:",
                error
            );

            return false;

        }

    },


    reset() {

        try {

            const storage = this.getStorage();
            storage.removeItem(this.STORAGE_KEY);
            delete this.memoryStorage[this.STORAGE_KEY];

            return true;

        } catch (error) {

            console.error(
                "NOORY reset error:",
                error
            );

            return false;

        }

    },


    updateAnswer(state, sceneId, value) {

        state.answers[sceneId] = value;

        this.save(state);

    },


    updateSelection(state, sceneId, value) {

        state.selections[sceneId] = value;

        this.save(state);

    },


    completeScene(state, sceneId) {

        if (
            !state.completedScenes.includes(sceneId)
        ) {

            state.completedScenes.push(sceneId);

        }

        this.save(state);

    },


    getSavedProgress() {

        const state = this.load();

        return {

            scene: state.currentScene,

            history: state.history,

            answers: state.answers,

            selections: state.selections,

            completedScenes: state.completedScenes

        };

    }

};