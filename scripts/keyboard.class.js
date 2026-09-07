/**
 * Manages keyboard states and touch/mouse control bindings.
 */
export class Keyboard {
    LEFT = false;
    RIGHT = false;
    UP = false;
    DOWN = false;
    ENTER = false;
    SPACE = false;
    D = false;

    // Menü-Steuerung
    mousePos = { x: -1, y: -1 };

    /**
     * Initializes keyboard state and touch listener bindings.
     */
    constructor() {
        this.initTouchListeners();
    }

    /**
     * Initializes touch and mouse button event listeners for UI controls.
     */
    initTouchListeners() {
        this.bindControl("btn-left", "LEFT");
        this.bindControl("btn-right", "RIGHT");
        this.bindControl("btn-jump", "UP");
        this.bindControl("btn-duck", "DOWN");
        this.bindControl("btn-throw", "SPACE");
    }

    /**
     * Binds touch and mouse events to a specific DOM button element.
     * @param {string} id - DOM element ID.
     * @param {string} property - Keyboard property to toggle.
     */
    bindControl(id, property) {
        const btn = document.getElementById(id);
        if (!btn) return;
        this.addTouchEvents(btn, property);
        this.addMouseEvents(btn, property);
    }

    /**
     * Adds mobile touch event listeners.
     * @param {HTMLElement} btn - Button element.
     * @param {string} property - Property to modify.
     */
    addTouchEvents(btn, property) {
        btn.addEventListener("touchstart", (e) => this.activateKey(e, property), { passive: false });
        btn.addEventListener("touchend", (e) => this.deactivateKey(e, property), { passive: false });
        btn.addEventListener("touchcancel", (e) => this.deactivateKey(e, property), { passive: false });
    }

    /**
     * Adds desktop mouse event listeners.
     * @param {HTMLElement} btn - Button element.
     * @param {string} property - Property to modify.
     */
    addMouseEvents(btn, property) {
        btn.addEventListener("mousedown", (e) => this.activateKey(e, property));
        btn.addEventListener("mouseup", (e) => this.deactivateKey(e, property));
        btn.addEventListener("mouseleave", (e) => this.deactivateKey(e, property));
    }

    /**
     * Sets key state to true.
     * @param {Event} e - Event object.
     * @param {string} property - Property to modify.
     */
    activateKey(e, property) {
        e.preventDefault();
        this[property] = true;
    }

    /**
     * Sets key state to false.
     * @param {Event} e - Event object.
     * @param {string} property - Property to modify.
     */
    deactivateKey(e, property) {
        e.preventDefault();
        this[property] = false;
    }

    /**
     * Initializes mouse and touch listeners for the start screen on the canvas.
     * @param {HTMLCanvasElement} canvas
     * @param {StartScreen} startScreen
     * @param {Function} onStartCallback
     */
    initMenuListeners(canvas, startScreen, onStartCallback) {
        this.initMouseMoveListener(canvas, startScreen);
        this.initClickListeners(canvas, startScreen, onStartCallback);
        this.initTouchClickListener(canvas, startScreen, onStartCallback);
    }

    /**
     * Initializes mouse move listener for hover effects.
     * @param {HTMLCanvasElement} canvas
     * @param {StartScreen} startScreen
     */
    initMouseMoveListener(canvas, startScreen) {
        canvas.addEventListener("mousemove", (event) => {
            const pos = this.calculateCanvasPos(canvas, event);
            this.mousePos = pos;
            if (startScreen) startScreen.handleMouseMove(pos.x, pos.y);
        });
    }

    /**
     * Initializes mouse click listener for menu selection.
     * @param {HTMLCanvasElement} canvas
     * @param {StartScreen} startScreen
     * @param {Function} onStartCallback
     */
    initClickListeners(canvas, startScreen, onStartCallback) {
        canvas.addEventListener("click", (event) => {
            const pos = this.calculateCanvasPos(canvas, event);
            this.processMenuAction(startScreen, pos.x, pos.y, onStartCallback);
        });
    }

    /**
     * Initializes touch start listener for mobile menu selection.
     * @param {HTMLCanvasElement} canvas
     * @param {StartScreen} startScreen
     * @param {Function} onStartCallback
     */
    initTouchClickListener(canvas, startScreen, onStartCallback) {
        canvas.addEventListener("touchstart", (event) => {
            event.preventDefault();
            const pos = this.calculateTouchPos(canvas, event);
            this.processMenuAction(startScreen, pos.x, pos.y, onStartCallback);
        }, { passive: false });
    }

    /**
     * Calculates standard mouse canvas coordinates.
     * @param {HTMLCanvasElement} canvas
     * @param {MouseEvent} event
     * @returns {Object}
     */
    calculateCanvasPos(canvas, event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }

    /**
     * Calculates scaled touch canvas coordinates.
     * @param {HTMLCanvasElement} canvas
     * @param {TouchEvent} event
     * @returns {Object}
     */
    calculateTouchPos(canvas, event) {
        const rect = canvas.getBoundingClientRect();
        const touch = event.touches[0];
        return {
            x: (touch.clientX - rect.left) * (canvas.width / rect.width),
            y: (touch.clientY - rect.top) * (canvas.height / rect.height)
        };
    }

    /**
     * Processes menu actions triggered by click or touch.
     * @param {StartScreen} startScreen
     * @param {number} x
     * @param {number} y
     * @param {Function} onStartCallback
     */
    processMenuAction(startScreen, x, y, onStartCallback) {
        let action = startScreen.handleClick(x, y);
        if (action === "start") {
            onStartCallback();
        }
        if (action === "exit") {
            window.location.reload();
        }
    }
}