import { world, system } from "@minecraft/server";

const activePlayers = new Map();

world.afterEvents.itemCompleteUse.subscribe((event) => {
    const { itemStack, source: player } = event;

    if (itemStack.hasTag("farmersdelight:is_garlic")) {
        refreshGarlicEffect(player, 75, { startFrom: 72, stopAt: 70 });
    }
    else if (itemStack.hasTag("farmersdelight:is_garlic_clove")) {
        refreshGarlicEffect(player, 18, { startFrom: 15, stopAt: 12 });
    }
    else if (itemStack.hasTag("dumplings_delight:dumpling") && activePlayers.has(player.id)) {
        const hunger = player.getComponent('minecraft:player.hunger');
        hunger.setCurrentValue(Math.min(hunger.currentValue + 1, hunger.effectiveMax));
    }
});

world.afterEvents.entityDie.subscribe((event) => {
    const { deadEntity } = event;
    if (deadEntity.typeId !== "minecraft:player") return;
    const playerId = deadEntity.id;
    if (activePlayers.has(playerId)) {
        clearPlayerEffects(playerId);
        deadEntity.onScreenDisplay.setActionBar({ text: "" });
    }
});

world.afterEvents.playerInteractWithBlock.subscribe((event) => {
    const { player, block } = event;

    if (block.typeId === "dumplings_delight:dumpling_medley" && activePlayers.has(player.id)) {
        const stage = block.permutation.getState("dumplings_delight:food_block_stage");

        if (stage !== undefined && stage < 7) {
            const hunger = player.getComponent('minecraft:player.hunger');
            hunger.setCurrentValue(Math.min(hunger.currentValue + 1, hunger.effectiveMax));
        }
    }
});

function refreshGarlicEffect(player, newDuration, countdownConfig) {
    const playerId = player.id;
    const currentTick = system.currentTick;
    const newEndTick = currentTick + newDuration * 20;

    if (activePlayers.has(playerId)) {
        const currentData = activePlayers.get(playerId);
        const currentEndTick = currentData.endTick;
        const currentRemainingTime = Math.max(0, Math.floor((currentEndTick - currentTick) / 20));

        if (newDuration <= currentRemainingTime) {
            return;
        }

        clearPlayerEffects(playerId);
    }

    const particleInterval = system.runInterval(() => {
        if (activePlayers.has(playerId)) {
            try {
                player.runCommand("particle dumplings_delight:garlic_effect ~ ~0.5 ~ ");
            } catch (e) {
                clearPlayerEffects(playerId);
            }
        }
    }, 10);

    const interval = system.runInterval(() => {
        if (!activePlayers.has(playerId)) {
            clearPlayerEffects(playerId);
            return;
        }

        const secondsLeft = Math.max(0, Math.floor((newEndTick - system.currentTick) / 20));

        try {
            if ((secondsLeft <= countdownConfig.startFrom && secondsLeft > countdownConfig.stopAt) ||
                (secondsLeft <= 3 && secondsLeft > 0)) {
                player.onScreenDisplay.setActionBar({
                    translate: "dumplings_delight.garlic.countdown",
                    with: [secondsLeft.toString()]
                });
            }
            else if (secondsLeft <= 0) {
                player.onScreenDisplay.setActionBar({
                    translate: "dumplings_delight.garlic.expire"
                });
                clearPlayerEffects(playerId);
            }
        } catch (e) {
            clearPlayerEffects(playerId);
        }
    }, 20);

    activePlayers.set(playerId, {
        endTick: newEndTick,
        interval,
        particleInterval
    });

    player.onScreenDisplay.setActionBar({
        translate: "dumplings_delight.garlic.activate",
        with: [newDuration.toString()]
    });
}

function clearPlayerEffects(playerId) {
    if (activePlayers.has(playerId)) {
        const data = activePlayers.get(playerId);
        system.clearRun(data.interval);
        system.clearRun(data.particleInterval);
        activePlayers.delete(playerId);
    }
}