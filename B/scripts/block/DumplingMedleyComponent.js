var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { system, StartupEvent } from "@minecraft/server";
import { ItemAPI } from "../lib/ItemAPI";
import { EventAPI } from "../lib/EventAPI";

export class DumplingMedleyComponent {
    constructor() {
        this.onPlayerInteract = this.onPlayerInteract.bind(this);
    }

    onPlayerInteract(args) {
        const block = args.block;
        const player = args.player;
        const dimension = args.dimension;
        const stage = Number(block.permutation.getState("dumplings_delight:food_block_stage"));
        const hunger = player.getComponent('minecraft:player.hunger');
        const saturation = player.getComponent('minecraft:player.saturation');

        if (!hunger || !saturation) return;

        if (stage < 2) {
            block.setPermutation(block.permutation.withState("dumplings_delight:food_block_stage", stage + 1));
            player.addEffect('regeneration', 3 * 20, { amplifier: 0 });
            hunger.setCurrentValue(Math.min(hunger.currentValue + 5, hunger.effectiveMax));
            saturation.setCurrentValue(Math.min(saturation.currentValue + 7, saturation.effectiveMax));
            player.playSound("random.eat");
        }
        else if (stage < 5 && stage > 1) {
            block.setPermutation(block.permutation.withState("dumplings_delight:food_block_stage", stage + 1));
            player.addEffect('regeneration', 3 * 20, { amplifier: 0 });
            hunger.setCurrentValue(Math.min(hunger.currentValue + 6, hunger.effectiveMax));
            saturation.setCurrentValue(Math.min(saturation.currentValue + 8.4, saturation.effectiveMax));
            player.playSound("random.eat");
        }
        else if (stage < 7 && stage > 4) {
            block.setPermutation(block.permutation.withState("dumplings_delight:food_block_stage", stage + 1));
            player.addEffect('regeneration', 3 * 20, { amplifier: 0 });
            hunger.setCurrentValue(Math.min(hunger.currentValue + 8, hunger.effectiveMax));
            saturation.setCurrentValue(Math.min(saturation.currentValue + 14.4, saturation.effectiveMax));
            player.playSound("random.eat");
        }
        else if (stage == 7) {
            ItemAPI.spawn(block, "minecraft:bowl", 1);
            dimension.setBlockType(block.location, "minecraft:air");
            player.playSound("dig.cloth");
        }
    }

    register(args) {
        args.blockComponentRegistry.registerCustomComponent('dumplings_delight:dumpling_medley', new DumplingMedleyComponent());
    }
}

__decorate([
    EventAPI.register(system.beforeEvents.startup),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [StartupEvent]),
    __metadata("design:returntype", void 0)
], DumplingMedleyComponent.prototype, "register", null);