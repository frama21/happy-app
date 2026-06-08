import { app, BrowserWindow } from "electron"
import { join } from "path"

// --- Windows GPU stability ---------------------------------------------------
// On some Windows GPU drivers, Electron/Chromium crashes the compositor when it
// has to paint native form widgets (the cause of the old "blank white screen"
// when interacting with a number input). This app is a lightweight form-only UI
// with no GPU-heavy content, so opting out of hardware acceleration removes that
// entire crash class at no perceptible cost. Must run before app.whenReady().
// If you'd rather keep acceleration, comment this out and instead try one of:
//   app.commandLine.appendSwitch("use-angle", "gl")    // or "d3d9"
app.disableHardwareAcceleration()

// Never let Chromium instantiate the native Autofill/datalist popup widget,
// another native surface that can crash on value-change on fragile drivers.
app.commandLine.appendSwitch("disable-features", "Autofill")

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    show: false, // show only once content is painted, to avoid a white flash
    backgroundColor: "#111827", // non-white, so any blank frame isn't jarring
    webPreferences: {
      preload: join(__dirname, "../preload/index.mjs"),
      sandbox: false
    }
  })

  mainWindow.once("ready-to-show", () => mainWindow.show())

  // Recovery net: without this, a renderer/GPU death leaves the window
  // permanently white. Reload instead of staying blank.
  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    console.error("[main] render-process-gone:", details.reason)
    if (details.reason !== "clean-exit") mainWindow.reload()
  })
  mainWindow.webContents.on("unresponsive", () => {
    console.error("[main] renderer unresponsive; reloading")
    mainWindow.reload()
  })

  // Mengatur URL berdasarkan mode (development vs production)
  if (!app.isPackaged && process.env["ELECTRON_RENDERER_URL"]) {
    mainWindow.loadURL(process.env["ELECTRON_RENDERER_URL"])
  } else {
    mainWindow.loadFile(join(__dirname, "../renderer/index.html"))
  }
}

// Diagnostic only: also catches GPU/utility child-process death so the reason
// shows up in logs if anything ever crashes again.
app.on("child-process-gone", (_event, details) => {
  console.error("[main] child-process-gone:", details.type, details.reason)
})

app.whenReady().then(() => {
  createWindow()

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit()
})
