import { Golem } from "./Golem.class.js";
import { Ghost } from "./Ghost.class.js";
import { Spider } from "./spider.class.js";

/**
 * Manages collision detections between the character, enemies, projectiles, and items.
 */
export class CollisionManager {
    /**
     * Creates a collision manager instance.
     * @param {World} world - Reference to the game world.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Checks all game collision types in a single frame.
     */
    checkAllCollisions() {
        if (this.world.character.energy <= 0) return;
        this.checkCollisionsWithEnemies();
        this.checkCollisionsWithProjectiles();
        this.checkCollisionsWithDrops();
    }

    /**
     * Evaluates collisions between character and active enemies.
     */
    checkCollisionsWithEnemies() {
        this.world.enemies.forEach((enemy, index) => {
            if (enemy instanceof Ghost) {
                this.handleGhostCollision(enemy);
            }
            if (enemy instanceof Golem) {
                this.handleGolemCollision(enemy, index);
            }
            if (enemy instanceof Spider) {
                this.handleSpiderCollision(enemy, index);
            }
        });
    }

    /**
     * Handles interactions and collisions with Ghost boss.
     * @param {Ghost} enemy - Ghost boss instance.
     */
    handleGhostCollision(enemy) {
        if (enemy.isDead) return;
        let distanceToBoss = enemy.x - this.world.character.x;
        if (distanceToBoss < 900 && distanceToBoss > -200) {
            enemy.isActivated = true;
        }
        if (this.world.character.isColliding(enemy)) {
            this.inflictPlayerDamage();
        }
    }

    /**
     * Handles interactions and combat jumps on Golems.
     * @param {Golem} enemy - Golem instance.
     * @param {number} index - Index in enemies array.
     */
    handleGolemCollision(enemy, index) {
        if (this.isJumpingOnGolem(enemy)) {
            this.executeGolemDefeat(enemy, index);
        } else if (this.world.character.isColliding(enemy)) {
            this.inflictPlayerDamage();
        }
    }

    /**
     * Checks if character is performing a jump attack on a Golem.
     * @param {Golem} enemy
     * @returns {boolean}
     */
    isJumpingOnGolem(enemy) {
        let char = this.world.character;
        return (
            char.isColliding(enemy) &&
            char.speedY < 0 &&
            char.y + char.height - 30 <= enemy.y + 20
        );
    }

    /**
     * Executes Golem defeat actions.
     * @param {Golem} enemy
     * @param {number} index
     */
    executeGolemDefeat(enemy, index) {
        this.world.crystalDrops.push(enemy.createDrop());
        this.world.enemies.splice(index, 1);
        this.world.character.speedY = 15;
    }

    /**
     * Handles interactions and combat jumps on Spiders.
     * @param {Spider} enemy - Spider instance.
     * @param {number} index - Index in enemies array.
     */
    handleSpiderCollision(enemy, index) {
        if (enemy.isDead || !enemy.hasLanded) return;
        this.updateSpiderActivation(enemy);
        if (this.isJumpingOnSpider(enemy)) {
            this.executeSpiderDefeat(enemy, index);
        } else if (this.world.character.isColliding(enemy)) {
            this.inflictPlayerDamage();
        }
    }

    /**
     * Updates spider activation state based on distance.
     * @param {Spider} enemy
     */
    updateSpiderActivation(enemy) {
        let distanceToSpider = enemy.x - this.world.character.x;
        if (distanceToSpider < 700 && distanceToSpider > -200) {
            enemy.isActivated = true;
        }
    }

    /**
     * Checks if character is performing a jump attack on a Spider.
     * @param {Spider} enemy
     * @returns {boolean}
     */
    isJumpingOnSpider(enemy) {
        let char = this.world.character;
        return (
            char.isColliding(enemy) &&
            char.speedY < 0 &&
            char.y + char.height - 30 <= enemy.y + 20
        );
    }

    /**
     * Executes Spider defeat actions.
     * @param {Spider} enemy
     * @param {number} index
     */
    executeSpiderDefeat(enemy, index) {
        enemy.isDead = true;
        this.world.crystalDrops.push(enemy.createDrop());
        this.world.enemies.splice(index, 1);
        this.world.character.speedY = 20;
    }

    /**
     * Inflicts damage on the player and plays hit sound.
     */
    inflictPlayerDamage() {
        this.world.character.hit(1);
        this.world.audioHub.playPlayerHit();
    }

    /**
     * Checks projectile hits on targets and player.
     */
    checkCollisionsWithProjectiles() {
        this.world.throwableObjects.forEach((projectile, pIndex) => {
            if (projectile.isPlayerCore) {
                this.checkPlayerCoreHits(projectile, pIndex);
            } else {
                this.checkBossProjectileHits(projectile, pIndex);
            }
        });
    }

    /**
     * Checks if player core hits the boss.
     * @param {CrystalProjectile} projectile - Projectile.
     * @param {number} pIndex - Projectile array index.
     */
    checkPlayerCoreHits(projectile, pIndex) {
        this.world.enemies.forEach((enemy) => {
            if (this.isValidBossHitTarget(enemy, projectile)) {
                enemy.hit(1);
                this.world.audioHub.playBossHit();
                this.world.throwableObjects.splice(pIndex, 1);
            }
        });
    }

    /**
     * Validates if enemy is a valid target for player projectile.
     * @param {Object} enemy
     * @param {CrystalProjectile} projectile
     * @returns {boolean}
     */
    isValidBossHitTarget(enemy, projectile) {
        return (
            enemy instanceof Ghost &&
            enemy.isActivated &&
            !enemy.isDead &&
            projectile.isColliding(enemy)
        );
    }

    /**
     * Checks if boss projectile hits the character.
     * @param {CrystalProjectile} projectile - Projectile.
     * @param {number} pIndex - Projectile array index.
     */
    checkBossProjectileHits(projectile, pIndex) {
        let charBox = this.buildCharacterHitBox();
        if (this.isBoxColliding(charBox, projectile)) {
            this.inflictPlayerDamage();
            this.world.throwableObjects.splice(pIndex, 1);
        }
    }

    /**
     * Builds character bounding box considering ducking state.
     * @returns {Object}
     */
    buildCharacterHitBox() {
        let char = this.world.character;
        let charBox = {
            x: char.x,
            y: char.y,
            width: char.width,
            height: char.height,
        };
        if (this.world.keyboard.DOWN) {
            charBox.y += 60;
            charBox.height = 90;
        }
        return charBox;
    }

    /**
     * Helper to check basic bounding box collision.
     * @param {Object} box1 - First box.
     * @param {Object} box2 - Second box.
     * @returns {boolean} True if colliding.
     */
    isBoxColliding(box1, box2) {
        return (
            box1.x + box1.width > box2.x &&
            box1.y + box1.height > box2.y &&
            box1.x < box2.x + box2.width &&
            box1.y < box2.y + box2.height
        );
    }

    /**
     * Checks collections of drops and coins.
     */
    checkCollisionsWithDrops() {
        this.checkCrystalDropCollisions();
        this.checkCoinCollisions();
    }

    /**
     * Checks crystal drop collisions with character.
     */
    checkCrystalDropCollisions() {
        this.world.crystalDrops.forEach((drop, index) => {
            if (this.world.character.isColliding(drop)) {
                this.world.character.crystals++;
                this.world.crystalDrops.splice(index, 1);
            }
        });
    }

    /**
     * Checks coin collisions with character.
     */
    checkCoinCollisions() {
        if (!this.world.level?.coins) return;
        this.world.level.coins.forEach((coin, index) => {
            if (this.world.character.isColliding(coin)) {
                let char = this.world.character;
                char.coins = Math.min(5, (char.coins || 0) + 1);
                this.world.level.coins.splice(index, 1);
            }
        });
    }
}
