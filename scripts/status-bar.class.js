import { DrawableObject } from "./drawable-object.class.js";
import { ImageHub } from "./image.hub.js";

/**
 * Represents on-screen UI status bars (HP, coins, cores, boss health).
 */
export class StatusBar extends DrawableObject {
    percentage = 5;
    type = "hp";
    currentValue = 0;

    /**
     * Creates a status bar instance.
     * @param {string} type - Type descriptor ('hp', 'boss_hp', 'cores', 'coins').
     * @param {number} x - X coordinate.
     * @param {number} y - Y coordinate.
     * @param {number} [width=200] - Width.
     * @param {number} [height=50] - Height.
     */
    constructor(type, x, y, width = 200, height = 50) {
        super();
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.setPercentage(5);
    }

    /**
     * Sets status bar percentage value and resolves corresponding sprite image.
     * @param {number} currentVal - Current value quantity.
     */
    setPercentage(currentVal) {
        this.currentValue = currentVal;
        let clampedVal = Math.max(0, Math.min(currentVal, 5));
        this.percentage = clampedVal;
        let path = this.resolveImageIndex(clampedVal);
        this.loadImage(path);
    }

    /**
     * Resolves the correct image asset path depending on bar type and value.
     * @param {number} val - Clamped value index.
     * @returns {string} Path to image asset.
     */
    resolveImageIndex(val) {
        if (this.type === "hp") return ImageHub.CHARACTER.HUD.HP_BARS[val];
        if (this.type === "boss_hp") return ImageHub.BOSS.BOSS_HP_BARS[val];
        if (this.type === "cores") return ImageHub.HUD.CORE_BARS[val];
        if (this.type === "coins") return ImageHub.HUD.COIN_BARS[val];
    }

    /**
     * Overrides draw to render the status bar and numeric quantity if applicable.
     * @param {CanvasRenderingContext2D} ctx
     */
    draw(ctx) {
        super.draw(ctx);
        if (this.shouldDrawValue()) {
            this.drawNumericValue(ctx);
        }
    }

    /**
     * Checks if the status bar type requires a numeric quantity label.
     * @returns {boolean} True if coins or cores type.
     */
    shouldDrawValue() {
        return this.type === "coins" || this.type === "cores";
    }

    /**
     * Draws the numeric value with a themed gradient and shadow effect.
     * @param {CanvasRenderingContext2D} ctx
     */
    drawNumericValue(ctx) {
        ctx.save();
        ctx.font = "16px 'Press Start 2P', monospace";
        let textX = this.x + this.width + 15;
        let textY = this.y + this.height / 2 + 6;
        ctx.fillStyle = this.createValueGradient(ctx, textX, textY);
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 8;
        ctx.fillText(`${this.currentValue}`, textX, textY);
        ctx.restore();
    }

    /**
     * Creates a linear color gradient matching the design style.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} textX - X position for gradient start.
     * @param {number} textY - Y position for gradient start.
     * @returns {CanvasGradient} The resulting gradient object.
     */
    createValueGradient(ctx, textX, textY) {
        let gradient = ctx.createLinearGradient(
            textX,
            textY - 15,
            textX + 50,
            textY,
        );
        gradient.addColorStop(0, "#00f0ff");
        gradient.addColorStop(1, "#ff00ff");
        return gradient;
    }
}
