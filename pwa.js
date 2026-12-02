/* NOORY — optional offline PWA support (works on HTTPS / localhost). */
(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .then(function (registration) {
        registration.update().catch(function () {});
      })
      .catch(function (error) {
        console.warn("NOORY offline installation is unavailable in this browser context:", error);
      });
  });
})();
