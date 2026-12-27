import CheckboxUsesRow from "@/components/common/CheckboxUsesRow";
import InfoTooltip from "@/components/common/InfoTooltip";
import RollLink from "@/components/common/RollLink";
import { $echoOfTheNexusUsed } from "@/js/character/dynamic-state/dm/echoOfTheNexusStore";
import { DiceString } from "@/js/common/DiceString";
import { useStore } from "@/js/hooks/useStore";
import type { ReferenceRendered } from "@/js/utils/render-5etools/ReferenceTypes";

interface Props {
  reference: ReferenceRendered;
}

export default function EchoOfTheNexusRow({ reference }: Props) {
  const used = useStore($echoOfTheNexusUsed);

  return (
    <tr>
      <td>
        [DM] <InfoTooltip reference={reference}>Echo of the Nexus</InfoTooltip>
      </td>
      <td className="modifier">
        +<RollLink dice={new DiceString("d4")}>1d4</RollLink>;{" "}
        <CheckboxUsesRow maxUses={1} currentUsed={used ?? 0} onChange={(newCount) => $echoOfTheNexusUsed.set(newCount > 0 ? newCount : undefined)} />{" "}
        long rest
      </td>
    </tr>
  );
}
