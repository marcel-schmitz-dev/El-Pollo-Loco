import { World } from "./world.class.js";
import { Keyboard } from "./keyboard.class.js";
import { CrystalProjectile } from "./crystal-projectile.class.js";
import { AudioHub } from "./audio.hub.js";

let canvas;
let world;
let keyboard = new Keyboard();
let audioHub;

/**
 * Changes global audio volume level.
 * @param {string|number} val - Volume input value.
 */
function changeVolume(val) {
    if (window.audioHub) window.audioHub.setVolume(parseFloat(val));
}

/**
 * Toggles global audio mute state and updates UI button.
 */
function toggleMute() {
    if (!window.audioHub) return;
    let muted = window.audioHub.toggleMute();
    let btn = document.getElementById("mute-btn");
    updateMuteButtonUI(btn, muted);
}

/**
 * Updates the mute button UI text and class.
 * @param {HTMLElement} btn
 * @param {boolean} muted
 */
function updateMuteButtonUI(btn, muted) {
    if (!btn) return;
    btn.innerHTML = muted ? "🔇 Mute" : "🔊 Sound";
    btn.classList.toggle("active", muted);
}

/**
 * Initializes canvas, audio hub, game world, and fullscreen logic.
 */
function init() {
    canvas = document.getElementById("canvas");
    audioHub = new AudioHub();
    setupInitialMuteState();
    audioHub.setVolume(0.3);
    window.audioHub = audioHub;
    world = new World(canvas, keyboard);
    initFullscreen();
}

/**
 * Sets up the initial mute button appearance.
 */
function setupInitialMuteState() {
    let btn = document.getElementById("mute-btn");
    if (!btn) return;
    btn.innerHTML = audioHub.isMuted ? "🔇 Mute" : "🔊 Sound";
    if (audioHub.isMuted) btn.classList.add("active");
}

/**
 * Sets up fullscreen toggle event listener and active state.
 */
function initFullscreen() {
    const fullscreenBtn = document.getElementById("fullscreen-btn");
    if (!fullscreenBtn) return;
    fullscreenBtn.addEventListener("click", () =>
        toggleFullscreen(fullscreenBtn),
    );
    document.addEventListener("fullscreenchange", () =>
        handleFullscreenChange(fullscreenBtn),
    );
}

/**
 * Toggles fullscreen mode on or off.
 * @param {HTMLElement} fullscreenBtn
 */
function toggleFullscreen(fullscreenBtn) {
    if (!document.fullscreenElement) {
        document.documentElement
            .requestFullscreen()
            .then(() => fullscreenBtn.classList.add("active"))
            .catch((err) => console.error("Fullscreen error:", err.message));
    } else if (document.exitFullscreen) {
        document.exitFullscreen();
    }
}

/**
 * Handles fullscreen change events to update button state.
 * @param {HTMLElement} fullscreenBtn
 */
function handleFullscreenChange(fullscreenBtn) {
    if (!document.fullscreenElement) {
        fullscreenBtn.classList.remove("active");
    }
}

window.init = init;
window.restartGame = () => location.reload();
window.nextLevel = () => alert("Next Level kommt bald!");
window.changeVolume = changeVolume;
window.toggleMute = toggleMute;

window.addEventListener("keydown", (e) => handleKeyDown(e));
window.addEventListener("keyup", (e) => handleKeyUp(e));

/**
 * Handles keydown events for movement and shooting.
 * @param {KeyboardEvent} e - Keyboard event.
 */
function handleKeyDown(e) {
    updateMovementKeys(e, true);
    if (e.key === "Enter") activateEnterKey(e);
    if (e.code === "Space") activateSpaceKey(e);
    if (["l", "L"].includes(e.key)) handleCharacterThrow();
}

/**
 * Updates movement key states based on key input.
 * @param {KeyboardEvent} e
 * @param {boolean} isPressed
 */
function updateMovementKeys(e, isPressed) {
    if (["d", "D"].includes(e.key)) keyboard.RIGHT = isPressed;
    if (["a", "A"].includes(e.key)) keyboard.LEFT = isPressed;
    if (["s", "S"].includes(e.key)) keyboard.DOWN = isPressed;
    if (["w", "W"].includes(e.key)) keyboard.UP = isPressed;
}

/**
 * Activates the enter key state.
 * @param {KeyboardEvent} e
 */
function activateEnterKey(e) {
    e.preventDefault();
    keyboard.ENTER = true;
}

/**
 * Activates the space key state.
 * @param {KeyboardEvent} e
 */
function activateSpaceKey(e) {
    e.preventDefault();
    keyboard.SPACE = true;
}

/**
 * Handles character crystal throwing action from keyboard shortcut.
 */
function handleCharacterThrow() {
    if (!world?.character) return;
    let success = world.character.throwCrystal();
    if (success) {
        setTimeout(() => createAndPushProjectile(), 250);
    }
}

/**
 * Creates and pushes a new crystal projectile into the world.
 */
function createAndPushProjectile() {
    let direction = world.character.otherDirection ? -1 : 1;
    let projectileX = calculateProjectileX(direction);
    let throwable = new CrystalProjectile(
        projectileX,
        world.character.y + 60,
        world,
        direction,
        true,
    );
    world.throwableObjects.push(throwable);
}

/**
 * Calculates the starting X coordinate for the projectile.
 * @param {number} direction
 * @returns {number}
 */
function calculateProjectileX(direction) {
    return direction === 1
        ? world.character.x + world.character.width + 20
        : world.character.x - 70;
}

/**
 * Handles keyup events to stop movement.
 * @param {KeyboardEvent} e - Keyboard event.
 */
function handleKeyUp(e) {
    updateMovementKeys(e, false);
    if (e.key === "Enter") keyboard.ENTER = false;
    if (e.code === "Space") keyboard.SPACE = false;
}
