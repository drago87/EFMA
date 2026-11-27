module.exports = {
  run: [
    {
      method: "script.download",
      params: {
        uri: "https://github.com/drago87/EmberForgeMindAdventures.git",
        path: "emberforge"
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "venv",
        path: "emberforge",
        message: [
          "uv pip install --upgrade pip",
          "uv pip install -r requirements.txt"
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: { venv: "venv", path: "emberforge" }
      }
    }
  ]
};
