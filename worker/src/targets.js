// Sites the Worker checks. Same list as targets.yaml at the repository root:
// test/targets-sync.test.js fails if the two drift apart.
// (The Worker checks status codes only; keyword checks stay in the probe to keep
// the Worker well inside the free plan's CPU time limit.)

export const TARGETS = [
  { name: "portfolio", url: "https://hamzabenismail.uk", expectStatus: 200 },
  { name: "chkobba", url: "https://chkooba.pages.dev", expectStatus: 200 },
  { name: "kalak", url: "https://kalaktn.pages.dev", expectStatus: 200 },
  { name: "fog-chess", url: "https://fog-chess-game.pages.dev", expectStatus: 200 },
  { name: "custom-checkers", url: "https://custom-checkers.pages.dev", expectStatus: 200 },
  { name: "chess-cipher", url: "https://chesscipher.pages.dev", expectStatus: 200 },
  { name: "cipher-chat", url: "https://cipher-chat.pages.dev", expectStatus: 200 },
  { name: "jobfit-ai", url: "https://jobfit-ai-hbi.pages.dev", expectStatus: 200 },
  { name: "readme-glow", url: "https://readme-glow.pages.dev", expectStatus: 200 },
  { name: "picopulse", url: "https://picopulse.pages.dev", expectStatus: 200 },
  { name: "super-ttt", url: "https://super-ttt.pages.dev", expectStatus: 200 },
  { name: "nani-os", url: "https://nani.is-a.dev", expectStatus: 200 },
  { name: "steg-bill", url: "https://fatoura.pages.dev/", expectStatus: 200 },
  { name: "dice-game", url: "https://dice-of-chance.pages.dev/", expectStatus: 200 },
  { name: "valenlink", url: "https://valenlink.pages.dev/", expectStatus: 200 },
  { name: "nani-blog", url: "https://nani-blog.pages.dev/", expectStatus: 200 },
  { name: "prayer-times", url: "https://prayer-times-tn.pages.dev/", expectStatus: 200 },
  { name: "derja-translator", url: "https://derja-translator.pages.dev/", expectStatus: 200 },
  { name: "rami", url: "https://rami-tn.pages.dev/", expectStatus: 200 },
  { name: "belote", url: "https://belote-tn.pages.dev/", expectStatus: 200 },
  { name: "interview-room", url: "https://interview-room.pages.dev/", expectStatus: 200 },
  { name: "applytrack", url: "https://applytrack.pages.dev/", expectStatus: 200 },
  { name: "setupcord", url: "https://setupcord.pages.dev/health", expectStatus: 200 },
  { name: "stackfall", url: "https://stack-fall.pages.dev/", expectStatus: 200 },
  { name: "patchping", url: "https://patchping.pages.dev/", expectStatus: 200 },
  { name: "patchping-health", url: "https://patchping.pages.dev/health", expectStatus: 200 },
  { name: "salvoverse", url: "https://salvoverse.pages.dev/", expectStatus: 200 },
  { name: "tetherchat", url: "https://tetherchat.pages.dev/", expectStatus: 200 },
];
