export class MenuContentHelper {
    /**
     * Draws the options/controls menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     * @param {Function} createTitleGradient
     * @param {Function} setHeadingShadow
     * @param {Function} resetShadow
     */
    static drawOptionsMenu(
        ctx,
        panelY,
        width,
        createTitleGradient,
        setHeadingShadow,
        resetShadow,
    ) {
        ctx.textAlign = "center";
        let titleGradient = createTitleGradient(ctx, panelY);
        setHeadingShadow(ctx, 2);
        this.renderOptionsHeader(ctx, panelY, width, titleGradient);
        this.renderOptionsBody(ctx, panelY, width);
        this.renderOptionsFooter(ctx, panelY, width);
        resetShadow(ctx);
    }

    /**
     * Renders the header title for the options menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     * @param {CanvasGradient} titleGradient
     */
    static renderOptionsHeader(ctx, panelY, width, titleGradient) {
        ctx.font = "bold 22px 'Press Start 2P', monospace";
        ctx.fillStyle = titleGradient;
        ctx.fillText("TASTENBELEGUNG", width / 2, panelY + 45);
    }

    /**
     * Renders the body text containing controls.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderOptionsBody(ctx, panelY, width) {
        ctx.font = "bold 20px sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText("A / D – Gehen", width / 2, panelY + 75);
        ctx.fillText("W – Springen", width / 2, panelY + 98);
        ctx.fillText("S – Ducken", width / 2, panelY + 121);
        ctx.fillText("S + A – Links krabbeln", width / 2, panelY + 144);
        ctx.fillText("S + D – Rechts krabbeln", width / 2, panelY + 167);
        ctx.fillText("L – Core werfen", width / 2, panelY + 190);
        ctx.fillText("Auf Golems springen = Core", width / 2, panelY + 210);
        ctx.fillText("Core auf Ghost-Boss werfen", width / 2, panelY + 240);
    }

    /**
     * Renders the footer hint for the options menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderOptionsFooter(ctx, panelY, width) {
        ctx.font = "italic 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText(
            "Klicke irgendwo, um zurückzugehen",
            width / 2,
            panelY + 310,
        );
    }

    /**
     * Draws the Impressum menu according to § 5 DDG.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     * @param {Function} createTitleGradient
     * @param {Function} setHeadingShadow
     * @param {Function} resetShadow
     */
    static drawImpressumMenu(
        ctx,
        panelY,
        width,
        createTitleGradient,
        setHeadingShadow,
        resetShadow,
    ) {
        ctx.textAlign = "center";
        let titleGradient = createTitleGradient(ctx, panelY);
        setHeadingShadow(ctx, 4);
        this.renderImpressumHeader(ctx, panelY, width, titleGradient);
        this.drawImpressumTextContent(ctx, panelY, width);
        this.renderImpressumFooter(ctx, panelY, width);
        resetShadow(ctx);
    }

    /**
     * Renders the header title for the impressum menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     * @param {CanvasGradient} titleGradient
     */
    static renderImpressumHeader(ctx, panelY, width, titleGradient) {
        ctx.font = "bold 22px 'Press Start 2P', monospace";
        ctx.fillStyle = titleGradient;
        ctx.fillText("IMPRESSUM", width / 2, panelY + 35);
    }

    /**
     * Renders the footer hint for the impressum menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderImpressumFooter(ctx, panelY, width) {
        ctx.font = "italic 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText(
            "Klicke irgendwo, um zurückzugehen",
            width / 2,
            panelY + 315,
        );
    }

    /**
     * Draws the text sections of the impressum menu.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static drawImpressumTextContent(ctx, panelY, width) {
        this.renderLegalSection(ctx, panelY, width);
        this.renderContactSection(ctx, panelY, width);
        this.renderGithubSection(ctx, panelY, width);
        this.renderCopyrightSection(ctx, panelY, width);
    }

    /**
     * Renders legal details section.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderLegalSection(ctx, panelY, width) {
        ctx.font = "bold 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText("Angaben gemäß § 5 DDG:", width / 2, panelY + 62);
        ctx.font = "14px sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText("Marcel Schmitz", width / 2, panelY + 80);
        ctx.fillText(
            "[Straße und Hausnummer] | [PLZ Ort]",
            width / 2,
            panelY + 98,
        );
    }

    /**
     * Renders contact details section.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderContactSection(ctx, panelY, width) {
        ctx.font = "bold 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText("Kontakt:", width / 2, panelY + 122);
        ctx.font = "14px sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            "E-Mail: m.schmitz.dev@gmail.com",
            width / 2,
            panelY + 140,
        );
    }

    /**
     * Renders GitHub profile link section.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderGithubSection(ctx, panelY, width) {
        ctx.font = "bold 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText("GitHub:", width / 2, panelY + 164);
        ctx.font = "14px sans-serif";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText("github.com/marcel-schmitz-dev", width / 2, panelY + 182);
    }

    /**
     * Renders copyright and assets credits section.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelY
     * @param {number} width
     */
    static renderCopyrightSection(ctx, panelY, width) {
        ctx.font = "bold 14px 'Press Start 2P', monospace";
        ctx.fillStyle = "#00f0ff";
        ctx.fillText("Copyright & Assets:", width / 2, panelY + 206);
        ctx.font = "13px sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            "© 2026 Marcel Schmitz. Alle Rechte vorbehalten.",
            width / 2,
            panelY + 224,
        );
        ctx.fillText(
            "Grafiken: KI & Icons8/Flaticon | Sounds: Pixabay",
            width / 2,
            panelY + 242,
        );
    }
}
