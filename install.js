module.exports = async (kernel, info) => {
  let run = [
    {
      method: "shell.run",
      params: {
        message: "git clone https://github.com/drago87/EmberForgeMindAdventures.git app"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "uv venv --python 3.12 env"
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -r requirements.txt"
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app"
        }
      }
    },
    {
	  method: "shell.run",
	  params: {
		venv: "env",
		path: "app",
		message: "uv pip install PySide6 PySide6-WebEngine"
	  }
	}
  ]
  return {
    run,
    requires: {
      bundle: "ai",
    }
  }
};
