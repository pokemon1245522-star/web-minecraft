import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/*
 * ASSET MANIFEST
 */
const ASSET_MANIFEST = [
    // --- BLOCKS ---
    { name: 'dirt', path: './assets/textures/blocks/dirt.png' },
    { name: 'grass_top', path: './assets/textures/blocks/grass_top.png' },
    { name: 'grass_side', path: './assets/textures/blocks/grass_side.png' },
    { name: 'stone', path: './assets/textures/blocks/stone.png' },
    { name: 'cobblestone', path: './assets/textures/blocks/cobblestone.png' },
    { name: 'oak_planks', path: './assets/textures/blocks/oak_planks.png' },
    { name: 'oak_log_side', path: './assets/textures/blocks/oak_log_side.png' },
    { name: 'oak_log_top', path: './assets/textures/blocks/oak_log_top.png' },
    { name: 'oak_leaves', path: './assets/textures/blocks/oak_leaves.png' },
    { name: 'sand', path: './assets/textures/blocks/sand.png' },
    { name: 'gravel', path: './assets/textures/blocks/gravel.png' },
    { name: 'bedrock', path: './assets/textures/blocks/bedrock.png' },
    { name: 'glass', path: './assets/textures/blocks/glass.png' },
    
    // --- ITEMS (TOOLS & WEAPONS) ---
    // Sticks
    { name: 'stick', path: './assets/textures/items/stick.png' },

    // Pickaxes
    { name: 'wooden_pickaxe', path: './assets/textures/items/wooden_pickaxe.png' },
    { name: 'stone_pickaxe', path: './assets/textures/items/stone_pickaxe.png' },
    // (Iron kept just in case, but you can remove if you don't have texture)
    { name: 'iron_pickaxe', path: './assets/textures/items/iron_pickaxe.png' },

    // Axes
    { name: 'wooden_axe', path: './assets/textures/items/wooden_axe.png' },
    { name: 'stone_axe', path: './assets/textures/items/stone_axe.png' },

    // Swords
    { name: 'wooden_sword', path: './assets/textures/items/wooden_sword.png' },
    { name: 'stone_sword', path: './assets/textures/items/stone_sword.png' },
    
    // --- MOBS ---
    { name: 'cow', path: './assets/textures/mobs/cow.png' },
    { name: 'sheep', path: './assets/textures/mobs/sheep.png' },
    { name: 'zombie', path: './assets/textures/mobs/zombie.png' },

    // --- UI ICONS ---
    { name: 'crosshair', path: './assets/textures/ui/crosshair.png' },
    { name: 'hotbar_selector', path: './assets/textures/ui/selector.png' }
];

export const Resources = {
    textures: new Map(),
    
    getTexture(name) {
        const tex = this.textures.get(name);
        if (!tex) {
            console.warn(`[Resources] Missing texture request: ${name}`);
            return this.textures.get('error');
        }
        return tex;
    }
};

export class Loader {

    static async loadAllAssets(onProgress) {
        console.log(`[Loader] Starting load of ${ASSET_MANIFEST.length} assets...`);
        
        const textureLoader = new THREE.TextureLoader();
        let loadedCount = 0;
        const total = ASSET_MANIFEST.length;

        this.createFallbackTexture();

        const loadPromises = ASSET_MANIFEST.map(asset => {
            return new Promise((resolve, reject) => {
                textureLoader.load(
                    asset.path,
                    (texture) => {
                        this.processTexture(texture);
                        Resources.textures.set(asset.name, texture);
                        loadedCount++;
                        if (onProgress) {
                            const percent = Math.floor((loadedCount / total) * 100);
                            onProgress(percent, `Loading ${asset.name}...`);
                        }
                        resolve();
                    },
                    undefined,
                    (err) => {
                        console.error(`[Loader] CRITICAL ERROR: Could not load ${asset.path}`);
                        Resources.textures.set(asset.name, Resources.textures.get('error'));
                        loadedCount++;
                        resolve(); 
                    }
                );
            });
        });

        await Promise.all(loadPromises);
        console.log("[Loader] All assets processing complete.");
    }

    static processTexture(texture) {
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.colorSpace = THREE.SRGBColorSpace;
    }

    static createFallbackTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ff00ff';
        ctx.fillRect(0, 0, 32, 32);
        ctx.fillRect(32, 32, 32, 32);
        ctx.fillStyle = '#000000';
        ctx.fillRect(32, 0, 32, 32);
        ctx.fillRect(0, 32, 32, 32);
        const texture = new THREE.CanvasTexture(canvas);
        this.processTexture(texture);
        Resources.textures.set('error', texture);
    }
}