/* Linux Gamer Life - offline shell and installability. */
// Bump CACHE when you need to force a fresh offline cache.
const CACHE = "lgl-v63";

const CORE = [
  "/",
  "/index.html",
  "/about.html",
  "/videos.html",
  "/community.html",
  "/projects.html",
  "/toolkit.html",
  "/aboutmylinux.html",
  "/launchcommands.html",
  "/mysetup.html",
  "/ai.html",
  "/404.html",
  "/manifest.json",
  "/assets/css/site.css",
  "/assets/css/desk.css",
  "/assets/css/launch-options.css",
  "/aboutmylinux/aboutmylinux.css",
  "/assets/js/theme.js",
  "/assets/js/desk.js",
  "/assets/js/nav.js",
  "/assets/js/jokes.js",
  "/assets/js/launch-options.js",
  "/assets/js/panels.js",
  "/assets/js/terminal.js",
  "/assets/js/site-terminal.js",
  "/assets/js/site.js",
  "/aboutmylinux/catalog.js",
  "/aboutmylinux/aboutmylinux.js",
  "/data/projects.js?v=6787398471",
  "/data/stats.js?v=6787398471",
  "/data/launch-options.js",
  "/data/supporters.js?v=6787398471",
  "/assets/fonts/inter-latin.woff2",
  "/assets/fonts/inter-latin-ext.woff2",
  "/assets/fonts/jetbrains-mono-latin.woff2",
  "/assets/fonts/jetbrains-mono-latin-ext.woff2",
  "/assets/theme/monochrome/logo.svg",
  "/assets/theme/monochrome/logo.png",
  "/assets/theme/monochrome/apple-touch-icon.png",
  "/assets/theme/harry-green/logo.svg",
  "/assets/theme/harry-green/logo.png",
  "/assets/theme/harry-green/apple-touch-icon.png",
  "/assets/theme/light-pink/logo.svg",
  "/assets/theme/light-pink/logo.png",
  "/assets/theme/light-pink/apple-touch-icon.png",
  "/assets/theme/deep-blue/logo.svg",
  "/assets/theme/deep-blue/logo.png",
  "/assets/theme/deep-blue/apple-touch-icon.png",
  "/assets/theme/deep-purple/logo.svg",
  "/assets/theme/deep-purple/logo.png",
  "/assets/theme/deep-purple/apple-touch-icon.png",
  "/assets/theme/gruvbox/logo.svg",
  "/assets/theme/gruvbox/logo.png",
  "/assets/theme/gruvbox/apple-touch-icon.png",
  "/assets/theme/tokyo/logo.svg",
  "/assets/theme/tokyo/logo.png",
  "/assets/theme/tokyo/apple-touch-icon.png",
  "/assets/theme/nord/logo.svg",
  "/assets/theme/nord/logo.png",
  "/assets/theme/nord/apple-touch-icon.png",
  "/assets/theme/mocha/logo.svg",
  "/assets/theme/mocha/logo.png",
  "/assets/theme/mocha/apple-touch-icon.png",
  "/assets/theme/dracula/logo.svg",
  "/assets/theme/dracula/logo.png",
  "/assets/theme/dracula/apple-touch-icon.png",
  "/assets/theme/everforest/logo.svg",
  "/assets/theme/everforest/logo.png",
  "/assets/theme/everforest/apple-touch-icon.png",
  "/assets/theme/kanagawa/logo.svg",
  "/assets/theme/kanagawa/logo.png",
  "/assets/theme/kanagawa/apple-touch-icon.png",
  "/assets/theme/rosepine/logo.svg",
  "/assets/theme/rosepine/logo.png",
  "/assets/theme/rosepine/apple-touch-icon.png",
  "/assets/theme/solarized/logo.svg",
  "/assets/theme/solarized/logo.png",
  "/assets/theme/solarized/apple-touch-icon.png",
  "/assets/theme/onedark/logo.svg",
  "/assets/theme/onedark/logo.png",
  "/assets/theme/onedark/apple-touch-icon.png",
  "/assets/theme/monokai/logo.svg",
  "/assets/theme/monokai/logo.png",
  "/assets/theme/monokai/apple-touch-icon.png",
  "/assets/theme/halloween/logo.svg",
  "/assets/theme/halloween/logo.png",
  "/assets/theme/halloween/apple-touch-icon.png",
  "/assets/theme/cream/logo.svg",
  "/assets/theme/cream/logo.png",
  "/assets/theme/cream/apple-touch-icon.png",
  "/assets/theme/gold/logo.svg",
  "/assets/theme/gold/logo.png",
  "/assets/theme/gold/apple-touch-icon.png",
  "/assets/img/logo.svg",
  "/assets/img/logo.png",
  "/assets/img/apple-touch-icon.png",
  "/assets/img/icon-192.png",
  "/assets/img/icon-512.png",
  "/assets/img/icon-maskable-192.png",
  "/assets/img/icon-maskable-512.png",
  "/assets/img/merch/fork-it-and-fix-it.png",
  "/assets/img/videos/solus.jpg",
  "/assets/img/videos/opensuse.jpg",
  "/assets/img/videos/debian.jpg",
  "/assets/img/videos/arch.jpg",
  "/assets/img/videos/void.jpg",
  "/assets/img/videos/nixos.jpg",
  "/assets/img/videos/playtron.jpg",
  "/assets/img/videos/regataos.jpg",
  "/assets/img/videos/bazzite.jpg",
  "/assets/img/videos/pikaos.jpg",
  "/assets/img/videos/garuda.jpg",
  "/assets/img/videos/nobara.jpg",
  "/assets/img/videos/steamos.jpg",
  "/assets/img/videos/cachyos.jpg",
  "/assets/img/videos/ubuntu.jpg",
  "/assets/img/videos/wayland.jpg",
  "/aboutmylinux/logos/browser/chromium.svg",
  "/aboutmylinux/logos/browser/edge.svg",
  "/aboutmylinux/logos/browser/firefox.svg",
  "/aboutmylinux/logos/browser/floorp.svg",
  "/aboutmylinux/logos/browser/google-chrome.svg",
  "/aboutmylinux/logos/browser/librewolf.svg",
  "/aboutmylinux/logos/browser/mullvad-browser.svg",
  "/aboutmylinux/logos/browser/opera.svg",
  "/aboutmylinux/logos/browser/tor-browser.svg",
  "/aboutmylinux/logos/browser/vivaldi.svg",
  "/aboutmylinux/logos/browser/waterfox.svg",
  "/aboutmylinux/logos/browser/zen-browser.svg",
  "/aboutmylinux/logos/desktop/budgie.png",
  "/aboutmylinux/logos/desktop/cinnamon.svg",
  "/aboutmylinux/logos/desktop/cosmic.svg",
  "/aboutmylinux/logos/desktop/deepin.svg",
  "/aboutmylinux/logos/desktop/enlightenment.svg",
  "/aboutmylinux/logos/desktop/gnome.svg",
  "/aboutmylinux/logos/desktop/kde-plasma.svg",
  "/aboutmylinux/logos/desktop/kineticwe.png",
  "/aboutmylinux/logos/desktop/lxde.svg",
  "/aboutmylinux/logos/desktop/lxqt.png",
  "/aboutmylinux/logos/desktop/mate.svg",
  "/aboutmylinux/logos/desktop/pantheon.svg",
  "/aboutmylinux/logos/desktop/xfce.svg",
  "/aboutmylinux/logos/desktop-shell/caelestia-shell.svg",
  "/aboutmylinux/logos/desktop-shell/dankmaterialshell.svg",
  "/aboutmylinux/logos/desktop-shell/noctalia.svg",
  "/aboutmylinux/logos/desktop-shell/phosh.png",
  "/aboutmylinux/logos/device/android.svg",
  "/aboutmylinux/logos/device/apple.svg",
  "/aboutmylinux/logos/device/chromebook.svg",
  "/aboutmylinux/logos/device/framework.svg",
  "/aboutmylinux/logos/device/ipad.svg",
  "/aboutmylinux/logos/device/iphone.svg",
  "/aboutmylinux/logos/device/legion.svg",
  "/aboutmylinux/logos/device/linux-pc.svg",
  "/aboutmylinux/logos/device/macbook.svg",
  "/aboutmylinux/logos/device/raspberry-pi.svg",
  "/aboutmylinux/logos/device/rog-ally.svg",
  "/aboutmylinux/logos/device/steam-deck.svg",
  "/aboutmylinux/logos/device/thinkpad.svg",
  "/aboutmylinux/logos/device/windows-pc.svg",
  "/aboutmylinux/logos/distros/alpine.svg",
  "/aboutmylinux/logos/distros/arch.svg",
  "/aboutmylinux/logos/distros/artix.svg",
  "/aboutmylinux/logos/distros/bazzite.svg",
  "/aboutmylinux/logos/distros/cachyos.svg",
  "/aboutmylinux/logos/distros/debian.svg",
  "/aboutmylinux/logos/distros/deepin.svg",
  "/aboutmylinux/logos/distros/elementary-os.svg",
  "/aboutmylinux/logos/distros/endeavouros.svg",
  "/aboutmylinux/logos/distros/fedora.svg",
  "/aboutmylinux/logos/distros/garuda-linux.svg",
  "/aboutmylinux/logos/distros/gentoo.svg",
  "/aboutmylinux/logos/distros/kali-linux.svg",
  "/aboutmylinux/logos/distros/kde-neon.svg",
  "/aboutmylinux/logos/distros/linux-mint.svg",
  "/aboutmylinux/logos/distros/manjaro.svg",
  "/aboutmylinux/logos/distros/mx-linux.svg",
  "/aboutmylinux/logos/distros/nixos.svg",
  "/aboutmylinux/logos/distros/nobara.svg",
  "/aboutmylinux/logos/distros/omarchy.svg",
  "/aboutmylinux/logos/distros/opensuse.svg",
  "/aboutmylinux/logos/distros/parrot-os.svg",
  "/aboutmylinux/logos/distros/pop-os.svg",
  "/aboutmylinux/logos/distros/raspberry-pi-os.svg",
  "/aboutmylinux/logos/distros/slackware.svg",
  "/aboutmylinux/logos/distros/solus.svg",
  "/aboutmylinux/logos/distros/steamos.svg",
  "/aboutmylinux/logos/distros/tails.svg",
  "/aboutmylinux/logos/distros/ubuntu.svg",
  "/aboutmylinux/logos/distros/void.svg",
  "/aboutmylinux/logos/distros/wildos.svg",
  "/aboutmylinux/logos/distros/zorin-os.svg",
  "/aboutmylinux/logos/editor/emacs.svg",
  "/aboutmylinux/logos/editor/geany.svg",
  "/aboutmylinux/logos/editor/helix.svg",
  "/aboutmylinux/logos/editor/kakoune.svg",
  "/aboutmylinux/logos/editor/kate.svg",
  "/aboutmylinux/logos/editor/lapce.svg",
  "/aboutmylinux/logos/editor/lgl-text-editor.png",
  "/aboutmylinux/logos/editor/micro.svg",
  "/aboutmylinux/logos/editor/nano.svg",
  "/aboutmylinux/logos/editor/neovim.svg",
  "/aboutmylinux/logos/editor/sublime-text.svg",
  "/aboutmylinux/logos/editor/vim.svg",
  "/aboutmylinux/logos/editor/vscode.svg",
  "/aboutmylinux/logos/editor/vscodium.svg",
  "/aboutmylinux/logos/editor/zed.svg",
  "/aboutmylinux/logos/file-manager/dolphin.svg",
  "/aboutmylinux/logos/file-manager/doublecmd.svg",
  "/aboutmylinux/logos/file-manager/gnome-files.svg",
  "/aboutmylinux/logos/file-manager/krusader.svg",
  "/aboutmylinux/logos/file-manager/lf.svg",
  "/aboutmylinux/logos/file-manager/luciole.svg",
  "/aboutmylinux/logos/file-manager/midnight-commander.svg",
  "/aboutmylinux/logos/file-manager/nemo.svg",
  "/aboutmylinux/logos/file-manager/pcmanfm.svg",
  "/aboutmylinux/logos/file-manager/ranger.svg",
  "/aboutmylinux/logos/file-manager/thunar.svg",
  "/aboutmylinux/logos/file-manager/vifm.svg",
  "/aboutmylinux/logos/file-manager/yazi.png",
  "/aboutmylinux/logos/init/dinit.png",
  "/aboutmylinux/logos/init/openrc.png",
  "/aboutmylinux/logos/init/runit.svg",
  "/aboutmylinux/logos/init/s6.svg",
  "/aboutmylinux/logos/init/systemd.svg",
  "/aboutmylinux/logos/init/sysvinit.svg",
  "/aboutmylinux/logos/phone-os/calyxos.svg",
  "/aboutmylinux/logos/phone-os/e-os.svg",
  "/aboutmylinux/logos/phone-os/grapheneos.svg",
  "/aboutmylinux/logos/phone-os/harmonyos.svg",
  "/aboutmylinux/logos/phone-os/ios.svg",
  "/aboutmylinux/logos/phone-os/kaios.svg",
  "/aboutmylinux/logos/phone-os/lineageos.svg",
  "/aboutmylinux/logos/phone-os/postmarketos.svg",
  "/aboutmylinux/logos/phone-os/sailfish-os.svg",
  "/aboutmylinux/logos/shell/bash.svg",
  "/aboutmylinux/logos/shell/dash.svg",
  "/aboutmylinux/logos/shell/elvish.svg",
  "/aboutmylinux/logos/shell/fish.svg",
  "/aboutmylinux/logos/shell/ksh.svg",
  "/aboutmylinux/logos/shell/nushell.svg",
  "/aboutmylinux/logos/shell/oils.svg",
  "/aboutmylinux/logos/shell/powershell.svg",
  "/aboutmylinux/logos/shell/sh.svg",
  "/aboutmylinux/logos/shell/tcsh.svg",
  "/aboutmylinux/logos/shell/zsh.svg",
  "/aboutmylinux/logos/terminal/alacritty.svg",
  "/aboutmylinux/logos/terminal/black-box.svg",
  "/aboutmylinux/logos/terminal/foot.svg",
  "/aboutmylinux/logos/terminal/ghostty.svg",
  "/aboutmylinux/logos/terminal/gnome-terminal.svg",
  "/aboutmylinux/logos/terminal/guake.png",
  "/aboutmylinux/logos/terminal/kitty.svg",
  "/aboutmylinux/logos/terminal/konsole.png",
  "/aboutmylinux/logos/terminal/ptyxis.svg",
  "/aboutmylinux/logos/terminal/rio.svg",
  "/aboutmylinux/logos/terminal/terminator.svg",
  "/aboutmylinux/logos/terminal/tilix.svg",
  "/aboutmylinux/logos/terminal/wezterm.svg",
  "/aboutmylinux/logos/terminal/xterm.svg",
  "/aboutmylinux/logos/terminal/yakuake.svg",
  "/aboutmylinux/logos/wm/awesome.svg",
  "/aboutmylinux/logos/wm/bspwm.svg",
  "/aboutmylinux/logos/wm/dwm.svg",
  "/aboutmylinux/logos/wm/fluxbox.svg",
  "/aboutmylinux/logos/wm/herbstluftwm.svg",
  "/aboutmylinux/logos/wm/hyprland.svg",
  "/aboutmylinux/logos/wm/i3.svg",
  "/aboutmylinux/logos/wm/icewm.svg",
  "/aboutmylinux/logos/wm/labwc.svg",
  "/aboutmylinux/logos/wm/leftwm.svg",
  "/aboutmylinux/logos/wm/niri.svg",
  "/aboutmylinux/logos/wm/openbox.svg",
  "/aboutmylinux/logos/wm/qtile.svg",
  "/aboutmylinux/logos/wm/river.svg",
  "/aboutmylinux/logos/wm/sway.svg",
  "/aboutmylinux/logos/wm/umbriel.svg",
  "/aboutmylinux/logos/wm/wayfire.png",
  "/aboutmylinux/logos/wm/xmonad.svg"
];

// A 200 with an empty body (or a failed fetch) must never reach the cache.
function isUsable(response) {
  if (!response || response.status !== 200) return false;
  return response.headers.get("content-length") !== "0";
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.all(
          CORE.map((url) =>
            fetch(url, { cache: "reload" })
              .then((response) => (isUsable(response) ? cache.put(url, response) : undefined))
              .catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (isUsable(response)) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (isUsable(cached)) return cached;
          if (request.mode === "navigate") {
            return caches
              .match("/index.html")
              .then((fallback) => (isUsable(fallback) ? fallback : Response.error()));
          }
          return Response.error();
        })
      )
  );
});
