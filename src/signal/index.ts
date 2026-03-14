// Shim: re-exports from extensions/signal/src/ (pending full migration cleanup)
export { monitorSignalProvider } from "../../extensions/signal/src/monitor.js";
export { probeSignal } from "../../extensions/signal/src/probe.js";
export { sendMessageSignal } from "../../extensions/signal/src/send.js";
export {
  sendReactionSignal,
  removeReactionSignal,
} from "../../extensions/signal/src/send-reactions.js";
export { resolveSignalReactionLevel } from "../../extensions/signal/src/reaction-level.js";
