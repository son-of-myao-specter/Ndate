/* =========================================
   NOORY — GAME ENGINE
========================================= */

(() => {


    /* =====================================
       STATE
    ===================================== */

    const state = NOORY_STATE.load();


    /* =====================================
       DOM REFERENCES
    ===================================== */

    const DOM = {

        counter:
            document.getElementById(
                "sceneCounter"
            ),

        progress:
            document.getElementById(
                "progressFill"
            ),

        eyebrow:
            document.getElementById(
                "storyEyebrow"
            ),

        title:
            document.getElementById(
                "storyTitle"
            ),

        text:
            document.getElementById(
                "storyText"
            ),

        choices:
            document.getElementById(
                "choiceContainer"
            ),

        input:
            document.getElementById(
                "inputContainer"
            ),

        specialScene:

            document.getElementById(
                "specialSceneContainer"
            ),

        caption:
            document.getElementById(
                "visualCaption"
            ),

        hint:
            document.getElementById(
                "storyHint"
            ),

        back:
            document.getElementById(
                "backButton"
            ),

        reset:
            document.getElementById(
                "resetButton"
            ),

        sound:
            document.getElementById(
                "soundToggle"
            ),

        stage:
            document.getElementById(
                "characterStage"
            ),

        container:
            document.getElementById(
                "storyContainer"
            )

    };


    /* =====================================
       CURRENT SCENE
    ===================================== */

    let currentSceneId =
        (window.NOORY_SCENES && window.NOORY_SCENES[state.currentScene])
            ? state.currentScene
            : "opening";


    /* =====================================
       HISTORY
    ===================================== */

    let history = Array.isArray(state.history)
        ? state.history.filter(sceneId => Boolean(window.NOORY_SCENES[sceneId]))
        : [];


    /* =====================================
       ANSWERS
    ===================================== */

    let answers = state.answers && typeof state.answers === "object" ? state.answers : {};


    /* =====================================
       SELECTIONS
    ===================================== */

    let selections =
        state.selections && typeof state.selections === "object" ? state.selections : {};


    /* =====================================
       COMPLETED SCENES
    ===================================== */

    let completedScenes = Array.isArray(state.completedScenes)
        ? state.completedScenes.filter(sceneId => Boolean(window.NOORY_SCENES[sceneId]))
        : [];

    // Restore the user's sound preference across visits.
    NOORY_AUDIO.muted = Boolean(state.muted);


    /* =====================================
       SCENE RETRIEVAL
    ===================================== */

    function getScene() {

        return NOORY_SCENES[
            currentSceneId
        ];

    }


    /* =====================================
       SAVE GAME
    ===================================== */

    function saveGame() {

        state.currentScene =
            currentSceneId;

        state.history =
            history;

        state.answers =
            answers;

        state.selections =
            selections;

        state.completedScenes =
            completedScenes;

        state.started = true;

        NOORY_STATE.save(state);

    }


    /* =====================================
       COMPLETE SCENE
    ===================================== */

    function markCompleted(sceneId) {

        if (
            !completedScenes.includes(sceneId)
        ) {

            completedScenes.push(sceneId);

        }

    }


    /* =====================================
       TRANSITION
    ===================================== */

    function goToScene(nextSceneId) {

        if (
            !NOORY_SCENES[nextSceneId]
        ) {

            console.error(
                "Scene does not exist:",
                nextSceneId
            );

            return;

        }

        markCompleted(
            currentSceneId
        );

        history.push(
            currentSceneId
        );

        currentSceneId =
            nextSceneId;

        saveGame();

        NOORY_AUDIO.clickSound();

        renderScene();

    }


    /* =====================================
       BACK
    ===================================== */

    function goBack() {

        if (!history.length) {

            return;

        }

        currentSceneId =
            history.pop();

        saveGame();

        NOORY_AUDIO.clickSound();

        renderScene();

    }


    /* =====================================
       RESET
    ===================================== */

    function resetGame() {

        const confirmed =
            confirm(
                "هل تريدين بدء الحكاية من جديد؟ " +
                "سيتم مسح التقدم المحفوظ."
            );

        if (!confirmed) {

            return;

        }

        NOORY_STATE.reset();

        currentSceneId =
            "opening";

        history = [];

        answers = {};

        selections = {};

        completedScenes = [];

        if (
            window.NOORY_CHARACTER_MANAGER &&
            typeof window.NOORY_CHARACTER_MANAGER.reset === "function"
        ) {
            window.NOORY_CHARACTER_MANAGER.reset();
        }

        renderScene();

    }


    /* =====================================
       RENDER INPUT FIELDS
    ===================================== */

    function renderInputs(scene) {

        DOM.input.innerHTML = "";

        if (
            !scene.inputFields
        ) {

            return;

        }

        scene.inputFields.forEach(
            field => {

                const wrapper =
                    document.createElement(
                        "div"
                    );

                wrapper.style.marginBottom =
                    "15px";


                const label =
                    document.createElement(
                        "label"
                    );

                label.textContent =
                    field.label;

                label.style.display =
                    "block";

                label.style.marginBottom =
                    "8px";

                label.style.fontSize =
                    "13px";

                label.style.color =
                    "var(--ink)";


                const input =
                    document.createElement(
                        "textarea"
                    );

                input.className =
                    "story-input";

                input.rows = 2;

                input.placeholder =
                    field.placeholder || "";


                input.value =
                    answers[
                        scene.id + "_" + field.id
                    ] || "";


                input.addEventListener(
                    "input",
                    () => {

                        answers[
                            scene.id + "_" + field.id
                        ] = input.value;

                        saveGame();

                    }
                );


                wrapper.appendChild(label);

                wrapper.appendChild(input);

                DOM.input.appendChild(
                    wrapper
                );

            }
        );

    }


    /* =====================================
       VALIDATE INPUT
    ===================================== */

    function validateInputs(scene) {

        if (
            !scene.inputFields
        ) {

            return true;

        }

        for (
            const field of
            scene.inputFields
        ) {

            if (!field.required) {

                continue;

            }

            const value =
                answers[
                    scene.id + "_" + field.id
                ];

            if (
                !value ||
                value.trim() === ""
            ) {

                alert(
                    "يرجى تعبئة الحقل: " +
                    field.label
                );

                NOORY_AUDIO.errorSound();

                return false;

            }

        }

        return true;

    }


    /* =====================================
       SAVE CONTRACT ACTION
    ===================================== */

    function saveContract() {

        const name =
            answers[
                "contract_contractName"
            ] || "";

        const message =
            answers[
                "contract_contractMessage"
            ] || "";


        selections.contract = {

            name: name,

            message: message,

            signedAt:
                new Date().toISOString()

        };


        saveGame();

        NOORY_AUDIO.successSound();

    }


    /* =========================================
       HANDLE ACTIONS
    ========================================= */

    function executeAction(action) {

        if (!action) {

            return true;

        }


        switch (action) {


            case "saveContract":

                if (

                    typeof
                    window.NOORY_CONTRACT_SAVE
                    === "function"

                ) {

                    return

                        window.NOORY_CONTRACT_SAVE();

                }

                return false;


            case "openMagazine":

                console.log(

                    "Magazine integration pending."

                );

                return true;


            default:

                console.warn(

                    "Unknown action:",

                    action

                );

                return true;

        }

    }


    /* =====================================
       OPENING SCENE INTERACTION
    ===================================== */

    function renderOpeningChoices(scene) {

        const dlg =
            (window.NOORY_DIALOGUES &&
                window.NOORY_DIALOGUES.opening) ||
            {};

        const choiceLabels = dlg.choices || {};

        const yesText =
            choiceLabels.yes || "ايوه";

        const paperText =
            choiceLabels.paper || "لما تجيب الورقه";

        const noText =
            choiceLabels.no || "لا";

        const yesReplySpeaker =
            dlg.yesReplySpeaker || "ناجي";

        const yesReplyText =
            dlg.yesReplyText || "يامجنونه لا لازم ورقه";

        const yesContinueText =
            dlg.yesContinueText || "الانتقال إلى الورقة";

        const escapeMessages = Array.isArray(
            dlg.noEscapeMessages
        )
            ? dlg.noEscapeMessages
            : [];

        const savedOpening =
            (selections && selections.opening) || {};

        let escapeAttempts =
            Number(savedOpening.escapeAttempts || 0);

        let escapeMsgIndex =
            typeof savedOpening.escapeMsgIndex === "number"
                ? savedOpening.escapeMsgIndex
                : -1;

        let showedYesReply =
            savedOpening.choice === "yes";

        DOM.choices.classList.add(
            "opening-choices-arena"
        );

        const yesBtn =
            document.createElement("button");
        yesBtn.type = "button";
        yesBtn.className =
            "choice-button primary";
        yesBtn.textContent = yesText;

        const paperBtn =
            document.createElement("button");
        paperBtn.type = "button";
        paperBtn.className =
            "choice-button";
        paperBtn.textContent = paperText;

        const noWrapper =
            document.createElement("div");
        noWrapper.className =
            "opening-no-zone";

        const noBtn =
            document.createElement("button");
        noBtn.type = "button";
        noBtn.className =
            "choice-button opening-no-btn";
        noBtn.textContent = noText;
        noWrapper.appendChild(noBtn);

        const feedbackArea =
            document.createElement("div");
        feedbackArea.className =
            "opening-feedback-stack";

        const replyBox =
            document.createElement("div");
        replyBox.className =
            "opening-reply-card";
        replyBox.hidden = !showedYesReply;

        function renderYesReplyCard() {
            replyBox.hidden = false;
            replyBox.innerHTML = `
                <span class="opening-speaker-tag">${yesReplySpeaker}</span>
                <p class="opening-reply-quote">«${yesReplyText}»</p>
                <button type="button" class="choice-button primary opening-proceed-btn">
                    ${yesContinueText}
                </button>
            `;
            const proceedBtn =
                replyBox.querySelector(
                    ".opening-proceed-btn"
                );
            if (proceedBtn) {
                proceedBtn.addEventListener(
                    "click",
                    () => {
                        goToScene("contract");
                    }
                );
            }
        }

        if (showedYesReply) {
            renderYesReplyCard();
        }

        const escapeBox =
            document.createElement("div");
        escapeBox.className =
            "opening-escape-box";
        escapeBox.hidden = escapeAttempts === 0;

        function updateEscapeDisplay() {
            if (escapeAttempts <= 0) {
                escapeBox.hidden = true;
                return;
            }
            escapeBox.hidden = false;
            if (escapeMessages.length > 0) {
                const idx =
                    escapeMsgIndex %
                    escapeMessages.length;
                escapeBox.textContent =
                    escapeMessages[idx];
            } else {
                escapeBox.textContent =
                    "محاولة رفض رقم " + escapeAttempts;
            }
        }

        updateEscapeDisplay();

        function evadeNoButton(event) {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }

            escapeAttempts += 1;
            escapeMsgIndex += 1;

            const zoneRect =
                noWrapper.getBoundingClientRect();
            const btnRect =
                noBtn.getBoundingClientRect();

            const maxOffsetX = Math.max(
                40,
                Math.floor(
                    (zoneRect.width - btnRect.width) / 2
                )
            );
            const maxOffsetY = 26;

            const dirX =
                escapeAttempts % 2 === 0 ? 1 : -1;
            const stepRatio =
                0.55 + ((escapeAttempts % 3) * 0.2);
            const dx = Math.round(
                dirX *
                    Math.min(
                        maxOffsetX,
                        95 * stepRatio
                    )
            );
            const dy =
                escapeAttempts % 3 === 1
                    ? -maxOffsetY
                    : escapeAttempts % 3 === 2
                    ? maxOffsetY
                    : -12;

            noBtn.style.transform =
                `translate(${dx}px, ${dy}px)`;

            selections.opening = {
                ...(selections.opening || {}),
                escapeAttempts,
                escapeMsgIndex
            };
            saveGame();

            if (
                window.NOORY_AUDIO &&
                typeof window.NOORY_AUDIO.clickSound ===
                    "function"
            ) {
                window.NOORY_AUDIO.clickSound();
            }

            updateEscapeDisplay();
        }

        yesBtn.addEventListener("click", () => {
            showedYesReply = true;
            selections.opening = {
                ...(selections.opening || {}),
                choice: "yes",
                reply: yesReplyText,
                escapeAttempts,
                escapeMsgIndex
            };
            saveGame();

            if (
                window.NOORY_AUDIO &&
                typeof window.NOORY_AUDIO.clickSound ===
                    "function"
            ) {
                window.NOORY_AUDIO.clickSound();
            }

            renderYesReplyCard();
        });

        paperBtn.addEventListener("click", () => {
            selections.opening = {
                ...(selections.opening || {}),
                choice: "paper",
                escapeAttempts,
                escapeMsgIndex
            };
            saveGame();
            goToScene("contract");
        });

        noBtn.addEventListener(
            "pointerenter",
            event => {
                if (
                    event.pointerType === "mouse"
                ) {
                    evadeNoButton(event);
                }
            }
        );

        noBtn.addEventListener(
            "touchstart",
            evadeNoButton,
            { passive: false }
        );

        noBtn.addEventListener(
            "click",
            evadeNoButton
        );

        feedbackArea.appendChild(replyBox);
        feedbackArea.appendChild(escapeBox);

        DOM.choices.appendChild(yesBtn);
        DOM.choices.appendChild(paperBtn);
        DOM.choices.appendChild(noWrapper);
        DOM.choices.appendChild(feedbackArea);

    }


    /* =====================================
       RENDER CHOICES
    ===================================== */

    function renderChoices(scene) {

        DOM.choices.innerHTML = "";
        DOM.choices.classList.remove(
            "opening-choices-arena"
        );

        if (
            !scene.choices
        ) {

            return;

        }

        if (
            scene.id === "opening"
        ) {

            const dlgPrompt =
                window.NOORY_DIALOGUES &&
                window.NOORY_DIALOGUES.opening &&
                window.NOORY_DIALOGUES.opening
                    .promptText;

            if (dlgPrompt) {
                DOM.title.textContent =
                    dlgPrompt;
            }

            renderOpeningChoices(scene);
            return;

        }

        scene.choices.forEach(
            choice => {

                const button =
                    document.createElement(
                        "button"
                    );

                button.className =
                    "choice-button";


                if (
                    choice.primary
                ) {

                    button.classList.add(
                        "primary"
                    );

                }


                button.textContent =
                    choice.text;


                button.addEventListener(
                    "click",
                    () => {


                        if (
                            !validateInputs(scene)
                        ) {

                            return;

                        }


                        const actionResult =

                            executeAction(
                                choice.action
                            );


                        if (
                            actionResult === false
                        ) {

                            return;

                        }


                        if (
                            choice.next
                        ) {

                            goToScene(
                                choice.next
                            );

                        }

                    }
                );


                DOM.choices.appendChild(
                    button
                );

            }
        );

    }


    /* =====================================
       SCENE COUNTER
    ===================================== */

    function renderCounter(scene) {

        DOM.counter.innerHTML =
            `المشهد <bdi dir="ltr">${scene.number} / 13</bdi>`;

    }


    /* =====================================
       PROGRESS
    ===================================== */

    function renderProgress(scene) {

        const progress =
            (scene.number / 13) * 100;


        DOM.progress.style.width =
            progress + "%";

    }


    /* =====================================
       CHARACTER STAGE
    ===================================== */

    function renderCharacterStage(scene) {

        DOM.stage.innerHTML = "";


        if (
            scene.characterConfig &&
            scene.characterConfig.enabled
        ) {

            DOM.stage.dataset.characterMode =
                "enabled";

        } else {

            DOM.stage.dataset.characterMode =
                "disabled";

        }


        if (
            window.NOORY_CHARACTER_MANAGER &&
            typeof window.NOORY_CHARACTER_MANAGER.renderForScene === "function"
        ) {

            window.NOORY_CHARACTER_MANAGER.renderForScene(
                DOM.stage,
                scene,
                selections
            );

        } else if (
            window.NOORY_CHARACTERS &&
            typeof window.NOORY_CHARACTERS.render === "function"
        ) {

            window.NOORY_CHARACTERS.render(
                DOM.stage,
                {
                    najiOutfit: "default",
                    noorOutfit: "default"
                }
            );

        }

    }


    /* =========================================
       SPECIAL SCENE RENDERER
    ========================================= */

    function renderSpecialScene(scene) {

        DOM.specialScene.innerHTML = "";

        DOM.specialScene.style.display =
            "none";


        if (
            !scene.specialRenderer
        ) {

            return;

        }


        DOM.specialScene.style.display =
            "block";


        if (
            typeof window.NOORY_SPECIAL_SCENES
            !== "undefined"
        ) {

            const renderer =
                window.NOORY_SPECIAL_SCENES[
                    scene.specialRenderer
                ];


            if (
                typeof renderer === "function"
            ) {

                renderer({

                    container:
                        DOM.specialScene,

                    state: state,

                    answers: answers,

                    selections: selections,

                    saveGame: saveGame,

                    goToScene: goToScene

                });

            }

        }

    }


    /* =====================================
       MAIN RENDER
    ===================================== */

    function renderScene() {

        const scene =
            getScene();


        if (!scene) {

            console.error(
                "Unable to load scene."
            );

            return;

        }


        DOM.eyebrow.textContent =
            scene.eyebrow || "";


        DOM.title.textContent =
            scene.title || "";


        DOM.text.textContent =
            scene.text || "";


        DOM.caption.textContent =
            scene.caption || "";


        DOM.hint.textContent =
            "كل اختيار يصنع ذكرى";


        renderCounter(scene);


        renderProgress(scene);


        renderInputs(scene);


        renderChoices(scene);


        renderCharacterStage(scene);


        renderSpecialScene(scene);


        if (
            window.NOORY_CHARACTER_MANAGER &&
            typeof window.NOORY_CHARACTER_MANAGER.enhanceSpecialScene === "function"
        ) {

            window.NOORY_CHARACTER_MANAGER.enhanceSpecialScene(
                scene,
                selections
            );

        }


        DOM.back.disabled =
            history.length === 0;


        DOM.sound.textContent =
            NOORY_AUDIO.muted
            ? "×"
            : "♫";


        DOM.container.classList.remove(
            "fade-in"
        );


        void DOM.container.offsetWidth;


        DOM.container.classList.add(
            "fade-in"
        );


        saveGame();

    }


    /* =====================================
       EVENT LISTENERS
    ===================================== */

    DOM.back.addEventListener(
        "click",
        goBack
    );


    DOM.reset.addEventListener(
        "click",
        resetGame
    );


    DOM.sound.addEventListener(
        "click",
        () => {

            const muted = NOORY_AUDIO.toggle();
            state.muted = muted;
            saveGame();

            DOM.sound.textContent =
                muted ? "×" : "♫";

        }
    );


    /* =====================================
       INITIALIZATION
    ===================================== */

    renderScene();


})();