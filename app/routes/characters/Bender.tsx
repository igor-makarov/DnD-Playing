import { useLoaderData } from "react-router";

import AbilitiesTable from "@/components/AbilitiesTable";
import CharacterNameTable from "@/components/CharacterNameTable";
import HitDiceTable from "@/components/HitDiceTable";
import HitPointsInput from "@/components/HitPointsInput";
import SavesTable from "@/components/SavesTable";
import SkillsTable from "@/components/SkillsTable";
import WeaponAttackTable from "@/components/WeaponAttackTable/WeaponAttackTable";
import D20TestCell from "@/components/common/D20TestCell";
import InfoTooltip from "@/components/common/InfoTooltip";
import RollLink from "@/components/common/RollLink";
import TextBox from "@/components/common/TextBox";
import EchoOfTheNexusRow from "@/components/dm/EchoOfTheNexusRow";
import LuckPointsCheckboxes from "@/components/feats/LuckPointsCheckboxes";
import HeroicInspirationCheckboxes from "@/components/species/human/HeroicInspirationCheckboxes";
import { $notes } from "@/js/character/dynamic-state/commonStores";
import BenderCharacter from "@/js/characters/BenderCharacter";
import { D20Test } from "@/js/common/D20Test";
import { DiceString } from "@/js/common/DiceString";
import type { ReferenceRendered } from "@/js/utils/render-5etools/ReferenceTypes";

const character = new BenderCharacter();

export function meta() {
  return [{ title: character.name }];
}

// Server-only: runs during pre-render, not bundled for client
export async function loader() {
  const { getClass } = await import("@/js/utils/render-5etools/getClass");
  const { getClassFeature } = await import("@/js/utils/render-5etools/getClassFeature");
  const { getFeat } = await import("@/js/utils/render-5etools/getFeat");
  const { getSpell } = await import("@/js/utils/render-5etools/getSpell");
  const { getSpecies } = await import("@/js/utils/render-5etools/getSpecies");
  const { getSubclass } = await import("@/js/utils/render-5etools/getSubclass");
  const { getSubclassFeature } = await import("@/js/utils/render-5etools/getSubclassFeature");
  const { getWeaponMastery } = await import("@/js/utils/render-5etools/getWeaponMastery");
  const { getVariantRule } = await import("@/js/utils/render-5etools/getVariantRule");
  const { getCondition } = await import("@/js/utils/render-5etools/getCondition");
  const { getItem } = await import("@/js/utils/render-5etools/getItem");
  const { echoOfTheNexusReference } = await import("@/js/character/dm/echoOfTheNexusReference");
  const { default: renderHTML } = await import("@/js/utils/render-5etools/renderHTML");

  return {
    echoOfTheNexusRef: renderHTML(echoOfTheNexusReference),
    speciesRef: renderHTML(getSpecies("Human")),
    classRef: renderHTML(getClass("Rogue")),
    swashbucklerRef: renderHTML(getSubclass("Rogue", "Swashbuckler", "PHB")),
    fancyFootworkRef: renderHTML(getSubclassFeature("Fancy Footwork", "Rogue", "Swashbuckler", "PHB", "XGE")),
    rakishAudacityRef: renderHTML(getSubclassFeature("Rakish Audacity", "Rogue", "Swashbuckler", "PHB", "XGE")),
    heroicInspirationRef: renderHTML(getVariantRule("Heroic Inspiration")),
    luckyRef: renderHTML(getFeat("Lucky")),
    magicInitiateRef: renderHTML(getFeat("Magic Initiate")),
    sneakAttackRef: renderHTML(getClassFeature("Sneak Attack", "Rogue")),
    cunningActionRef: renderHTML(getClassFeature("Cunning Action", "Rogue")),
    steadyAimRef: renderHTML(getClassFeature("Steady Aim", "Rogue")),
    weaponMasteryRef: renderHTML(getClassFeature("Weapon Mastery", "Rogue")),
    vexRef: renderHTML(getWeaponMastery("Vex")),
    nickRef: renderHTML(getWeaponMastery("Nick")),
    trueStrikeRef: renderHTML(getSpell("True Strike")),
    tollTheDeadRef: renderHTML(getSpell("Toll the Dead")),
    mageArmorRef: renderHTML(getSpell("Mage Armor")),
    unarmedStrikeRef: renderHTML(getVariantRule("Unarmed Strike")),
    grappledRef: renderHTML(getCondition("Grappled")),
    proneRef: renderHTML(getCondition("Prone")),
    thievesToolsRef: renderHTML(getItem("Thieves' Tools")),
    forgeryKitRef: renderHTML(getItem("Forgery Kit")),
  };
}

interface LoaderData {
  echoOfTheNexusRef: ReferenceRendered;
  speciesRef: ReferenceRendered;
  classRef: ReferenceRendered;
  swashbucklerRef: ReferenceRendered;
  fancyFootworkRef: ReferenceRendered;
  rakishAudacityRef: ReferenceRendered;
  heroicInspirationRef: ReferenceRendered;
  luckyRef: ReferenceRendered;
  magicInitiateRef: ReferenceRendered;
  sneakAttackRef: ReferenceRendered;
  cunningActionRef: ReferenceRendered;
  steadyAimRef: ReferenceRendered;
  weaponMasteryRef: ReferenceRendered;
  vexRef: ReferenceRendered;
  nickRef: ReferenceRendered;
  trueStrikeRef: ReferenceRendered;
  tollTheDeadRef: ReferenceRendered;
  mageArmorRef: ReferenceRendered;
  unarmedStrikeRef: ReferenceRendered;
  grappledRef: ReferenceRendered;
  proneRef: ReferenceRendered;
  thievesToolsRef: ReferenceRendered;
  forgeryKitRef: ReferenceRendered;
}

export default function BenderPage() {
  const {
    echoOfTheNexusRef,
    speciesRef,
    classRef,
    swashbucklerRef,
    fancyFootworkRef,
    rakishAudacityRef,
    heroicInspirationRef,
    luckyRef,
    magicInitiateRef,
    sneakAttackRef,
    cunningActionRef,
    steadyAimRef,
    weaponMasteryRef,
    vexRef,
    nickRef,
    trueStrikeRef,
    tollTheDeadRef,
    mageArmorRef,
    unarmedStrikeRef,
    grappledRef,
    proneRef,
    thievesToolsRef,
    forgeryKitRef,
  } = useLoaderData<LoaderData>();

  return (
    <>
      <base target="_blank" />
      <div className="row six-across">
        <AbilitiesTable character={character} />
      </div>
      <div className="row four-across">
        <div className="column">
          <table>
            <tbody>
              <tr>
                <th style={{ textAlign: "center" }}>Proficiency Bonus</th>
              </tr>
              <tr>
                <td className="modifier" style={{ textAlign: "center" }}>
                  <span className="mono">+{character.proficiencyBonus}&nbsp;</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="column">
          <table>
            <tbody>
              <tr>
                <th style={{ textAlign: "center" }}>AC</th>
              </tr>
              <tr>
                <td style={{ textAlign: "center" }}>
                  <span className="mono">{character.getArmorClass()}</span>
                  <span> (Mage Armor)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="column">
          <table>
            <tbody>
              <tr>
                <th style={{ textAlign: "center" }}>HP</th>
              </tr>
              <tr>
                <td style={{ textAlign: "center" }}>
                  <HitPointsInput hitPointMaximum={character.getHitPoints()} hitDiceByType={character.getHitDice()} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="column">
          <table>
            <tbody>
              <tr>
                <th style={{ textAlign: "center" }}>Initiative</th>
              </tr>
              <tr>
                <td className="modifier" style={{ textAlign: "center" }}>
                  <span className="checkCell">
                    <D20TestCell roll={character.getInitiative()} />
                  </span>
                  <span> (Rakish Audacity)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="row three-and-large">
        <div className="column">
          <SkillsTable title="Skills" character={character} />
        </div>
        <div className="column">
          <SavesTable title="Saves" character={character} />
          <HitDiceTable hitDice={character.getHitDice()} conModifier={character.getAbilityModifier("Con")} />
          <TextBox title="Notes" store={$notes} placeholder="Notes" rows={20} data-testid="notes-text-box" />
        </div>
        <div className="column">
          <WeaponAttackTable
            title="Weapon Attacks (True Strike)"
            weaponAttacks={character.getTrueStrikeWeaponAttacks()}
            damageAddons={character.getWeaponAttackAddons()}
          />
          <details>
            <summary>Weapon Attacks (plain)</summary>
            <WeaponAttackTable
              title="Weapon Attacks (plain)"
              weaponAttacks={character.getWeaponAttacks()}
              damageAddons={character.getWeaponAttackAddons()}
            />
          </details>
          <WeaponAttackTable
            title="Offhand Attacks"
            weaponAttacks={character.getOffhandWeaponAttacks()}
            damageAddons={character.getWeaponAttackAddons()}
          />
          <table>
            <tbody>
              <tr>
                <th colSpan={2} style={{ textAlign: "center" }}>
                  Unarmed Strike
                </th>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={unarmedStrikeRef}>Attack Modifier</InfoTooltip>
                </td>
                <td className="checkCell mono">
                  <D20TestCell roll={character.getUnarmedStrikeAttack()} />
                </td>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={unarmedStrikeRef}>Grapple/Shove DC</InfoTooltip>
                </td>
                <td className="checkCell mono">{character.getGrappleDC()}</td>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={grappledRef}>Grappled</InfoTooltip>
                </td>
                <td className="modifier">speed 0, DIS</td>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={proneRef}>Prone</InfoTooltip>
                </td>
                <td className="modifier">DIS/ADV</td>
              </tr>
            </tbody>
          </table>
          <table>
            <tbody>
              <tr>
                <th colSpan={2} style={{ textAlign: "center" }}>
                  Spells
                </th>
              </tr>
              <tr>
                <td>Spell Attack Modifier</td>
                <td className="checkCell mono">
                  <D20TestCell roll={character.getSpellAttack()} />
                </td>
              </tr>
              <tr>
                <td>Spell Save DC</td>
                <td className="checkCell mono">
                  <span className="mono">{character.getSpellSaveDC()}</span>
                </td>
              </tr>
              <tr>
                <th>Cantrips (at will)</th>
                <th className="modifier">Effect</th>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={trueStrikeRef}>True Strike</InfoTooltip>
                </td>
                <td className="modifier">attack w/CHA</td>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={tollTheDeadRef}>Toll the Dead</InfoTooltip>
                </td>
                <td className="checkCell mono">
                  <RollLink dice={character.getCantripDamage(new DiceString("d8"), new DiceString("d8"))} />{" "}
                  <RollLink dice={character.getCantripDamage(new DiceString("d12"), new DiceString("d12"))} />
                </td>
              </tr>
              <tr>
                <th>1st Level (1/day)</th>
                <th className="modifier">Effect</th>
              </tr>
              <tr>
                <td>
                  <InfoTooltip reference={mageArmorRef}>Mage Armor</InfoTooltip>
                </td>
                <td className="modifier">AC 13 + DEX</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="column features">
          <CharacterNameTable name={character.name} infoHref="/characters/Bender-info" />
          <table>
            <tbody>
              <tr>
                <th colSpan={2} style={{ textAlign: "center" }}>
                  Features
                </th>
              </tr>
              <tr>
                <th>Feature</th>
                <th className="modifier">Effect</th>
              </tr>
              <EchoOfTheNexusRow reference={echoOfTheNexusRef} />
              <tr>
                <td>Species</td>
                <td className="modifier">
                  <InfoTooltip reference={speciesRef}>Human</InfoTooltip>
                </td>
              </tr>
              <tr>
                <td>Class</td>
                <td className="modifier">
                  <InfoTooltip reference={classRef}>Rogue</InfoTooltip> {character.characterLevel}
                </td>
              </tr>
              <tr>
                <td>Subclass</td>
                <td className="modifier">
                  <InfoTooltip reference={swashbucklerRef}>Swashbuckler</InfoTooltip>
                </td>
              </tr>
              <tr>
                <td>
                  [Human] Resourceful (free <InfoTooltip reference={heroicInspirationRef}>Inspiration</InfoTooltip>)
                </td>
                <td className="modifier">
                  <HeroicInspirationCheckboxes />
                </td>
              </tr>
              <tr>
                <td>
                  [Feat] <InfoTooltip reference={luckyRef}>Lucky</InfoTooltip> (from background)
                </td>
                <td className="modifier">
                  <LuckPointsCheckboxes maxLuckPoints={character.getLuckPoints()} />
                </td>
              </tr>
              <tr>
                <td>
                  [Feat] <InfoTooltip reference={magicInitiateRef}>Magic Initiate</InfoTooltip> (from Human)
                </td>
                <td className="modifier">2 cantrips + 1 level 1</td>
              </tr>
              <tr>
                <td>
                  [Rogue 1] <InfoTooltip reference={sneakAttackRef}>Sneak Attack</InfoTooltip>
                </td>
                <td className="modifier">+{character.getSneakAttackDice().toString()} damage</td>
              </tr>
              <tr>
                <td>
                  [Rogue 1] <InfoTooltip reference={weaponMasteryRef}>Weapon Mastery</InfoTooltip>
                </td>
                <td className="modifier">
                  <InfoTooltip reference={vexRef}>Vex</InfoTooltip>, <InfoTooltip reference={nickRef}>Nick</InfoTooltip>
                </td>
              </tr>
              <tr>
                <td>
                  [Rogue 2] <InfoTooltip reference={cunningActionRef}>Cunning Action</InfoTooltip>
                </td>
                <td className="modifier">dash/disengage/hide</td>
              </tr>
              <tr>
                <td>
                  [Rogue 3] <InfoTooltip reference={steadyAimRef}>Steady Aim</InfoTooltip>
                </td>
                <td className="modifier">ADV; Speed 0</td>
              </tr>
              <tr>
                <td>
                  [Swashbuckler 3] <InfoTooltip reference={fancyFootworkRef}>Fancy Footwork</InfoTooltip>
                </td>
                <td className="modifier">no OA after attack</td>
              </tr>
              <tr>
                <td>
                  [Swashbuckler 3] <InfoTooltip reference={rakishAudacityRef}>Rakish Audacity</InfoTooltip>
                </td>
                <td className="modifier">duel Sneak Attack</td>
              </tr>
              <tr>
                <td>[Thieves&apos; Tools] Pick Lock (DC 15)</td>
                <td className="checkCell">
                  <D20TestCell roll={new D20Test("Ability Check", "Dex", character.getAbilityModifier("Dex"), character.createProficiency(true))} />
                </td>
              </tr>
              <tr>
                <td>[Thieves&apos; Tools] Disarm Trap (DC 15)</td>
                <td className="checkCell">
                  <D20TestCell roll={new D20Test("Ability Check", "Dex", character.getAbilityModifier("Dex"), character.createProficiency(true))} />
                </td>
              </tr>
              <tr>
                <td>[Forgery Kit] Mimic Handwriting (DC 15)</td>
                <td className="checkCell">
                  <D20TestCell roll={new D20Test("Ability Check", "Dex", character.getAbilityModifier("Dex"), character.createProficiency(true))} />
                </td>
              </tr>
              <tr>
                <td>[Forgery Kit] Duplicate Wax Seal (DC 20)</td>
                <td className="checkCell">
                  <D20TestCell roll={new D20Test("Ability Check", "Dex", character.getAbilityModifier("Dex"), character.createProficiency(true))} />
                </td>
              </tr>
            </tbody>
          </table>
          <table>
            <tbody>
              <tr>
                <th colSpan={2} style={{ textAlign: "center" }}>
                  Languages &amp; Tools
                </th>
              </tr>
              <tr>
                <td colSpan={2}>
                  <strong>Languages:</strong> Common, Deep Speech, Thieves&apos; Cant
                  <br />
                  <strong>Tools:</strong> <InfoTooltip reference={thievesToolsRef}>Thieves&apos; Tools</InfoTooltip> (Dex),{" "}
                  <InfoTooltip reference={forgeryKitRef}>Forgery Kit</InfoTooltip> (Dex)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
