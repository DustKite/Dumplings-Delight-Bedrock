import { Food } from "./item/Food";
import { LootingRegister } from "./item/LootingRegister";
import { DumplingMedleyComponent } from "./block/DumplingMedleyComponent";
import { CookingPotRecipeRegister } from "./Recipe/CookingPotRecipeRegister";
import "./effect/garlic.js";
new CookingPotRecipeRegister();
new Food();
new LootingRegister();
new DumplingMedleyComponent();