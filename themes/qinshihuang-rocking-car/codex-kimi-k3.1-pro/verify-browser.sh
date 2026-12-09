#!/usr/bin/env bash
set -euo pipefail
export AGENT_BROWSER_SESSION="${AGENT_BROWSER_SESSION:-kimi-qin-dreamcore}"
URL="${1:-http://127.0.0.1:8765/}"
agent-browser --session "$AGENT_BROWSER_SESSION" set viewport 1440 1000 >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" open "$URL" >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" wait --fn "document.body.dataset.ready === 'true' || !!document.body.dataset.error"
agent-browser --session "$AGENT_BROWSER_SESSION" wait --fn "getComputedStyle(document.querySelector('#loader')).visibility === 'hidden'"
agent-browser --session "$AGENT_BROWSER_SESSION" click '#pause' >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" eval "(()=>{window.__pauseBefore={time:window.__DREAM__.time,angle:window.__DREAM__.ride.rotation.x,torso:window.__DREAM__.ride.userData.emperor.torso.rotation.x};return window.__DREAM__.paused;})()"
agent-browser --session "$AGENT_BROWSER_SESSION" wait 400 >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" eval "({timeStable:window.__DREAM__.time===window.__pauseBefore.time,angleStable:window.__DREAM__.ride.rotation.x===window.__pauseBefore.angle,riderStable:window.__DREAM__.ride.userData.emperor.torso.rotation.x===window.__pauseBefore.torso})"
agent-browser --session "$AGENT_BROWSER_SESSION" click '#sound' >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" eval "({audio:window.__DREAM__.audio.context.state,enabled:window.__DREAM__.audio.enabled})"
agent-browser --session "$AGENT_BROWSER_SESSION" click '#sound' >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" click '#effects' >/dev/null
agent-browser --session "$AGENT_BROWSER_SESSION" eval "({muted:!window.__DREAM__.audio.enabled,effectsDisabled:!window.__DREAM__.effects,error:document.body.dataset.error||null})"
agent-browser --session "$AGENT_BROWSER_SESSION" console
