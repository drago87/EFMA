module.exports = {
  version: "8.0.0",
  title: "Emberforge Mind Adventure",
  description: "An alternative for SillyTavern",
  icon: "icon.png",

  menu: async (kernel, info) => {
    let installed = info.exists("app/env")

    let running = {
      install: info.running("install.js"),
      startServer: info.running("start-server.js"),
      startDesktop: info.running("start-desktop.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }

    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js"
      }]
    }

    if (!installed) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js"
      }]
    } 

	if (running.startServer) {
	  let local = info.local("start-server.js")

		if (local && local.url) {
		  return [{
			default: true,
			icon: "fa-solid fa-globe",
			text: "Web UI",
			href: local.url
		  }, {
			icon: "fa-solid fa-terminal",
			text: "Terminal",
			href: "start-server.js"
		  }]
		} else {
		  return [{
			default: true,
			icon: "fa-solid fa-terminal",
			text: "Terminal",
			href: "start-server.js"
		  }]
		}
	}

	if (running.startDesktop) {
	  return [{
		default: true,
		icon: "fa-solid fa-terminal",
		text: "Terminal",
		href: "start-desktop.js"
	  }]
	}



    if (running.update) {
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Updating",
        href: "update.js"
      }]
    }

    if (running.reset) {
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Resetting",
        href: "reset.js"
      }]
    }

    return [{
      default: true,
      icon: "fa-solid fa-power-off",
      text: "Start Web",
      href: "start-server.js"
    }, {
      icon: "fa-solid fa-power-off",
      text: "Start Desktop",
      href: "start-desktop.js"
    }, {
      icon: "fa-solid fa-plug",
      text: "Update",
      href: "update.js"
    }, {
      icon: "fa-solid fa-plug",
      text: "Install",
      href: "install.js"
    }, {
      icon: "fa-regular fa-circle-xmark",
      text: "Reset",
      href: "reset.js",
      confirm: "Are you sure you wish to reset EFMA?"
    }]
  }
}