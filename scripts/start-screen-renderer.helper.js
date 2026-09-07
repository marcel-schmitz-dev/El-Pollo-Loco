export class StartScreenRenderer {
    /**
     * Draws the complete visual background and panel.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} width
     * @param {number} height
     * @param {HTMLImageElement} bgImage
     */
    static drawBackgroundAndPanel(ctx, width, height, bgImage) {
        this.drawBackgroundOverlay(ctx, width, height);
        const panel = this.calculatePanelDimensions(width, height);
        this.renderClippedPanel(ctx, bgImage, panel);
        this.drawPanelBorder(
            ctx,
            panel.panelX,
            panel.panelY,
            panel.panelWidth,
            panel.panelHeight,
        );
    }

    /**
     * Calculates dimensions and position for the central panel.
     * @param {number} width
     * @param {number} height
     * @returns {Object}
     */
    static calculatePanelDimensions(width, height) {
        const panelWidth = 600;
        const panelHeight = 400;
        return {
            panelWidth,
            panelHeight,
            panelX: width / 2 - panelWidth / 2,
            panelY: height / 2 - panelHeight / 2,
        };
    }

    /**
     * Renders the panel with a clipping mask.
     * @param {CanvasRenderingContext2D} ctx
     * @param {HTMLImageElement} bgImage
     * @param {Object} panel
     */
    static renderClippedPanel(ctx, bgImage, panel) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(
            panel.panelX,
            panel.panelY,
            panel.panelWidth,
            panel.panelHeight,
        );
        ctx.clip();
        this.drawImagePanel(
            ctx,
            bgImage,
            panel.panelX,
            panel.panelY,
            panel.panelWidth,
            panel.panelHeight,
        );
        ctx.restore();
    }

    /**
     * Draws the dark background overlay.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} width
     * @param {number} height
     */
    static drawBackgroundOverlay(ctx, width, height) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.fillRect(0, 0, width, height);
    }

    /**
     * Draws the background image inside the panel.
     * @param {CanvasRenderingContext2D} ctx
     * @param {HTMLImageElement} bgImage
     * @param {number} panelX
     * @param {number} panelY
     * @param {number} panelWidth
     * @param {number} panelHeight
     */
    static drawImagePanel(
        ctx,
        bgImage,
        panelX,
        panelY,
        panelWidth,
        panelHeight,
    ) {
        if (bgImage.complete && bgImage.naturalWidth !== 0) {
            this.drawCompleteImagePanel(
                ctx,
                bgImage,
                panelX,
                panelY,
                panelWidth,
                panelHeight,
            );
        } else {
            ctx.fillStyle = "#1a0033";
            ctx.fillRect(panelX, panelY, panelWidth, panelHeight);
        }
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(panelX, panelY, panelWidth, panelHeight);
    }

    /**
     * Draws the loaded background image scaled into the panel.
     * @param {CanvasRenderingContext2D} ctx
     * @param {HTMLImageElement} bgImage
     * @param {number} panelX
     * @param {number} panelY
     * @param {number} panelWidth
     * @param {number} panelHeight
     */
    static drawCompleteImagePanel(
        ctx,
        bgImage,
        panelX,
        panelY,
        panelWidth,
        panelHeight,
    ) {
        const metrics = this.getImageMetrics(bgImage, panelWidth, panelHeight);
        const params = this.calculateImageDrawParams(
            panelX,
            panelY,
            panelWidth,
            panelHeight,
            metrics.imgRatio,
            metrics.panelRatio,
        );
        ctx.drawImage(
            bgImage,
            params.offsetX,
            params.offsetY,
            params.drawWidth,
            params.drawHeight,
        );
    }

    /**
     * Extracts image metrics and aspect ratios.
     * @param {HTMLImageElement} bgImage
     * @param {number} panelWidth
     * @param {number} panelHeight
     * @returns {Object}
     */
    static getImageMetrics(bgImage, panelWidth, panelHeight) {
        const imgWidth = bgImage.naturalWidth;
        const imgHeight = bgImage.naturalHeight;
        return {
            imgWidth,
            imgHeight,
            imgRatio: imgWidth / imgHeight,
            panelRatio: panelWidth / panelHeight,
        };
    }

    /**
     * Calculates scaling parameters and offsets for the image.
     * @param {number} panelX
     * @param {number} panelY
     * @param {number} panelWidth
     * @param {number} panelHeight
     * @param {number} imgRatio
     * @param {number} panelRatio
     * @returns {Object}
     */
    static calculateImageDrawParams(
        panelX,
        panelY,
        panelWidth,
        panelHeight,
        imgRatio,
        panelRatio,
    ) {
        let drawWidth = panelWidth;
        let drawHeight = panelHeight;
        let offsetX = panelX;
        let offsetY = panelY;

        if (imgRatio > panelRatio) {
            drawWidth = panelHeight * imgRatio;
            offsetX = panelX - (drawWidth - panelWidth) / 2;
        } else {
            drawHeight = panelWidth / imgRatio;
            offsetY = panelY - (drawHeight - panelHeight) / 2;
        }
        return { drawWidth, drawHeight, offsetX, offsetY };
    }

    /**
     * Draws the neon border around the panel.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} panelX
     * @param {number} panelY
     * @param {number} panelWidth
     * @param {number} panelHeight
     */
    static drawPanelBorder(ctx, panelX, panelY, panelWidth, panelHeight) {
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 4;
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 15;
        ctx.strokeRect(panelX, panelY, panelWidth, panelHeight);
        ctx.shadowBlur = 0;
    }
}
