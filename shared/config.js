(function () {
  const root = typeof self !== "undefined" ? self : globalThis;
  root.PLUGIN_CHROME_VANILLA = root.PLUGIN_CHROME_VANILLA || {};

  root.PLUGIN_CHROME_VANILLA.CONFIG = {
    API_BASE: "https://api.example.com/api/v1",
    POLL_INTERVAL_MS: 3000,
  };

  root.PLUGIN_CHROME_VANILLA.KEYS = {
    TOKEN: "token",
    SETTINGS: "settings",
  };
})();
