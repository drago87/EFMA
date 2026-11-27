module.exports = ({args, info}) => {
  const menu = [];
  if (!info.exists("emberforge")) {
    menu.push({
      title: "Install EmberForge",
      run: { uri: "install.js", params: {} }
    });
  } else {
    menu.push({
      title: "Start Server",
      run: { uri: "start-server.js", params: {} }
    });
    menu.push({
      title: "Start Desktop",
      run: { uri: "start-desktop.js", params: {} }
    });
    if (info.local("url")) {
      menu.push({
        title: "Open Web UI",
        run: { uri: "open-web.js", params: {} }
      });
    }
  }
  return { menu };
};
