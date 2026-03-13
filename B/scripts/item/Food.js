var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { world } from "@minecraft/server";
import { methodEventSub } from "../lib/eventHelper";

export class Food {
    eat(args) {
        const itemStack = args.itemStack;
        const player = args.source;
        const useDuration = args.useDuration;
        if (useDuration)
            return;
        const weight = Math.floor(Math.random() * 100);

        switch (itemStack.typeId) {
            case "dumplings_delight:pufferfish_boiled_dumpling":
                player.addEffect('water_breathing', 3 * 20, { amplifier: 0 });
                if (weight < 10) {
                    player.addEffect('poison', 3 * 20, { amplifier: 0 });
                }
                break;
            case "dumplings_delight:dandelion_leaf_boiled_dumpling":
                player.addEffect('regeneration', 3 * 20, { amplifier: 0 });
                break;
            case "dumplings_delight:rabbit_meat_boiled_dumpling":
                player.addEffect('jump_boost', 30 * 20, { amplifier: 0 });
                break;
        }
    }
}
__decorate([
    methodEventSub(world.afterEvents.itemStopUse),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], Food.prototype, "eat", null);