/* =========================================
   NOORY — CONTRACT SCENE
   العقد الرمزي وموافقة الملكة نوري
========================================= */

window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

window.NOORY_SPECIAL_SCENES.contract = function ({
  container,
  state,
  answers,
  selections,
  saveGame
}) {
  const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.contract) || {};
  const approvedContractText =
    dlg.contractText ||
    "اتقدم للملكه أجمل واحلى دكتوره عرفتها الدنيا ، بأني أكون سند ووفي لها طول مااحياني الله";
  const approvedSignatureLabel =
    dlg.signatureLabel || "توقيع موافقة الملكه نوري";
  const symbolicNote =
    dlg.symbolicNote ||
    "هذا عقد رمزي ورومانسي داخل اللعبة، وليس عقدًا قانونيًا حقيقيًا.";

  const wrapper = document.createElement("div");
  wrapper.className = "contract-wrapper";

  const paper = document.createElement("div");
  paper.className = "contract-paper";

  paper.innerHTML = `
    <div class="contract-celebration-layer" id="contractCelebrationLayer" aria-hidden="true"></div>

    <div class="contract-decoration">
      <span>♡</span>
    </div>

    <div class="contract-header">
      <span class="contract-kicker">NOORY</span>
      <h2>عقد يومنا الجميل</h2>
      <p>${symbolicNote}</p>
    </div>

    <div class="contract-divider">
      <span>✦</span>
    </div>

    <div class="contract-body">
      <p class="contract-introduction">
        «${approvedContractText}»
      </p>

      <div class="contract-name-area">
        <label for="contractNameInput">اسم نور</label>
        <input
          type="text"
          id="contractNameInput"
          placeholder="اكتبي اسمك هنا"
          autocomplete="off"
        >
      </div>

      <div class="contract-message-area">
        <label for="contractMessageInput">خانة الإهداء</label>
        <textarea
          id="contractMessageInput"
          placeholder="اكتبي إهداءك هنا..."
          rows="3"
        ></textarea>
      </div>

      <div class="contract-signature-area">
        <label for="contractSignature">${approvedSignatureLabel}</label>

        <div class="signature-frame">
          <canvas id="contractSignature"></canvas>
        </div>

        <div class="signature-actions">
          <button id="clearSignature" type="button">مسح التوقيع</button>
        </div>
      </div>

      <div class="contract-footer">
        <div class="contract-date">
          <span>تاريخ الذكرى</span>
          <strong id="contractDate"></strong>
        </div>

        <div class="contract-seal" id="contractSeal">
          <span>♡</span>
          <small>LOVE</small>
        </div>
      </div>

      <div id="contractStatus" class="contract-status" aria-live="polite"></div>
    </div>
  `;

  wrapper.appendChild(paper);
  container.appendChild(wrapper);

  const nameInput = paper.querySelector("#contractNameInput");
  const messageInput = paper.querySelector("#contractMessageInput");
  const canvas = paper.querySelector("#contractSignature");
  const clearButton = paper.querySelector("#clearSignature");
  const status = paper.querySelector("#contractStatus");
  const seal = paper.querySelector("#contractSeal");
  const dateElement = paper.querySelector("#contractDate");
  const celebrationLayer = paper.querySelector("#contractCelebrationLayer");

  dateElement.textContent = new Intl.DateTimeFormat("ar", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date());

  const savedContract = selections.contract || {};
  nameInput.value = savedContract.name || "";
  messageInput.value = savedContract.message || "";

  if (savedContract.signed) {
    seal.classList.add("sealed");
  }

  let drawing = false;
  let hasSignature = false;
  let previousX = 0;
  let previousY = 0;

  function triggerCelebrationEffect() {
    if (!celebrationLayer) return;
    celebrationLayer.innerHTML = "";
    const symbols = ["✦", "♡", "❀", "✧", "♥"];
    for (let i = 0; i < 16; i++) {
      const spark = document.createElement("span");
      spark.className = "contract-spark";
      spark.textContent = symbols[i % symbols.length];
      spark.style.left = `${8 + ((i * 19) % 84)}%`;
      spark.style.animationDelay = `${(i % 5) * 0.08}s`;
      celebrationLayer.appendChild(spark);
    }
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#60433D";

    if (savedContract.signature) {
      const image = new Image();
      image.onload = () => {
        ctx.drawImage(image, 0, 0, rect.width, rect.height);
      };
      image.src = savedContract.signature;
      hasSignature = true;
    }
  }

  function getCoordinates(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function startDrawing(event) {
    event.preventDefault();
    drawing = true;
    const position = getCoordinates(event);
    previousX = position.x;
    previousY = position.y;
    canvas.setPointerCapture(event.pointerId);
  }

  function draw(event) {
    if (!drawing) return;
    event.preventDefault();
    const position = getCoordinates(event);
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(previousX, previousY);
    ctx.lineTo(position.x, position.y);
    ctx.stroke();
    previousX = position.x;
    previousY = position.y;
    hasSignature = true;
  }

  function stopDrawing() {
    drawing = false;
  }

  canvas.addEventListener("pointerdown", startDrawing);
  canvas.addEventListener("pointermove", draw);
  canvas.addEventListener("pointerup", stopDrawing);
  canvas.addEventListener("pointercancel", stopDrawing);
  canvas.addEventListener("pointerleave", stopDrawing);

  clearButton.addEventListener("click", () => {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasSignature = false;
    seal.classList.remove("sealed");
    if (celebrationLayer) celebrationLayer.innerHTML = "";
    status.textContent = "تم مسح التوقيع.";
  });

  function saveContract() {
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name) {
      status.textContent = "اكتبي اسم نور أولًا.";
      NOORY_AUDIO.errorSound();
      return false;
    }

    if (!hasSignature) {
      status.textContent = "يرجى إتمام التوقيع أولًا.";
      NOORY_AUDIO.errorSound();
      return false;
    }

    const signatureData = canvas.toDataURL("image/png");

    selections.contract = {
      ...selections.contract,
      name: name,
      message: message,
      contractText: approvedContractText,
      signatureLabel: approvedSignatureLabel,
      signature: signatureData,
      signedAt: new Date().toISOString(),
      signed: true
    };

    state.selections = selections;
    saveGame();

    seal.classList.add("sealed");
    triggerCelebrationEffect();
    status.textContent = "تمت الموافقة وختم العقد الرمزي بنجاح ♡";
    NOORY_AUDIO.successSound();

    return true;
  }

  nameInput.addEventListener("input", () => {
    selections.contract = {
      ...selections.contract,
      name: nameInput.value,
      contractText: approvedContractText,
      signatureLabel: approvedSignatureLabel
    };
    saveGame();
  });

  messageInput.addEventListener("input", () => {
    selections.contract = {
      ...selections.contract,
      message: messageInput.value,
      contractText: approvedContractText,
      signatureLabel: approvedSignatureLabel
    };
    saveGame();
  });

  requestAnimationFrame(resizeCanvas);
  window.NOORY_CONTRACT_SAVE = saveContract;
};
