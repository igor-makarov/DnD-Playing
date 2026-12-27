import { Character } from "@/js/character/Character";
import type { AttackAddon, Weapon } from "@/js/character/CharacterTypes";
import type { WeaponAttackData } from "@/js/character/WeaponAttackTypes";
import { D20Test } from "@/js/common/D20Test";
import { DiceString } from "@/js/common/DiceString";

export default class BenderCharacter extends Character {
  constructor() {
    super({
      name: "James Bender",
      abilityScores: {
        Str: 12,
        Dex: 14,
        Con: 13 + 1 /* Background +1 */,
        Int: 10,
        Wis: 8,
        Cha: 15 + 1 + 2 + 2 /* DM Bonus +1, Background +2, Level 4 ASI +2 */,
      },
      classLevels: [{ className: "Rogue", level: 4 }],

      skillProficiencies: [
        { skill: "Deception" }, // Rogue
        { skill: "Intimidation" }, // Rogue
        { skill: "Persuasion", multiplier: 2 }, // Rogue with Expertise
        { skill: "Stealth", multiplier: 2 }, // Rogue with Expertise
        { skill: "Performance" }, // Background
        { skill: "Investigation" }, // Background
        { skill: "Acrobatics" }, // Human
      ],
      saveProficiencies: [
        { save: "Dex" }, // Rogue
        { save: "Int" }, // Rogue
      ],
      hitPointRolls: [
        { level: 1, die: new DiceString("d8"), roll: 8 },
        { level: 2, die: new DiceString("d8"), roll: 5 },
        { level: 3, die: new DiceString("d8"), roll: 7 },
        { level: 4, die: new DiceString("d8"), roll: 8 },
      ],
    });
  }

  getWeapons(): Weapon[] {
    return [
      { weapon: "Shortsword (Vex)", ability: "Dex", damage: new DiceString("d6") },
      { weapon: "Dagger (Nick)", ability: "Dex", damage: new DiceString("d4") },
      { weapon: "Dart (Vex)", ability: "Dex", damage: new DiceString("d4") },
      { weapon: "Shortbow (Vex)", ability: "Dex", damage: new DiceString("d6") },
    ];
  }

  // True Strike weapon attacks - transforms plain weapons to use Charisma with extra radiant damage
  getTrueStrikeWeaponAttacks(): WeaponAttackData[] {
    const extraRadiant = this.getCantripDamage(new DiceString("0"), new DiceString("d6"));
    const weapons = this.getWeapons();

    return weapons.map((weapon) => {
      const totalDamage = DiceString.sum([weapon.damage, extraRadiant]);
      const damageWithAbility = new DiceString(totalDamage, this.getAbilityModifier("Cha"));
      const weaponBonus = totalDamage.getModifier();

      return {
        weapon: weapon.weapon,
        attackRoll: new D20Test("Attack Roll", "Cha", this.getAbilityModifier("Cha"), this.createProficiency(true), weaponBonus),
        damage: damageWithAbility.normalize(),
      };
    });
  }

  // Offhand weapons don't add ability modifier to damage (no Two-Weapon Fighting style)
  getOffhandWeapons(): Weapon[] {
    return [
      { weapon: "Dagger (Nick)", ability: "Dex", damage: new DiceString("d4") },
      { weapon: "Shortsword (Vex)", ability: "Dex", damage: new DiceString("d6") },
    ];
  }

  getOffhandWeaponAttacks(): import("@/js/character/WeaponAttackTypes").WeaponAttackData[] {
    return this.getOffhandWeapons().map((w) => {
      const weaponBonus = w.damage.getModifier();
      // Offhand: no ability modifier added to damage
      return {
        weapon: w.weapon,
        attackRoll: new D20Test("Attack Roll", w.ability, this.getAbilityModifier(w.ability), this.createProficiency(true), weaponBonus),
        damage: w.damage.normalize(),
      };
    });
  }

  getSneakAttackDice(): DiceString {
    const rogueLevel = this.getClassLevel("Rogue");
    const sneakAttackDice = Math.ceil(rogueLevel / 2);
    return new DiceString("d6").multiply(sneakAttackDice);
  }

  getAttackAddons(): AttackAddon[] {
    return [{ name: "Sneak Attack (1/turn)", damage: { optional: true, damage: this.getSneakAttackDice() } }];
  }

  // Rakish Audacity: Dexterity modifier + Charisma modifier
  getInitiative(): D20Test {
    return new D20Test("Ability Check", "Dex", this.getAbilityModifier("Dex") + this.getAbilityModifier("Cha"));
  }

  // Spell Attack Modifier: Charisma modifier + Proficiency bonus (Magic Initiate)
  getSpellAttack(): D20Test {
    return new D20Test("Attack Roll", "Cha", this.getAbilityModifier("Cha"), this.createProficiency(true));
  }

  // Spell Save DC: 8 + Proficiency bonus + Charisma modifier
  getSpellSaveDC(): number {
    return 8 + this.getSpellAttack().getBonus();
  }

  // AC with Mage Armor: 13 + DEX modifier
  getArmorClass(): number {
    return 13 + this.getAbilityModifier("Dex");
  }

  // Lucky feat: Luck Points equal to Proficiency Bonus
  getLuckPoints(): number {
    return this.proficiencyBonus;
  }
}
