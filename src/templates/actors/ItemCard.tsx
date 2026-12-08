import { Raw } from "../../jsx/raw.mts";
import { Card } from "../reusable/Card";
import { Backpack, Chest } from "../reusable/Icons";

interface ItemCardProps {
    data: JsonSchema.ItemData;
    navId: string;
}

export function ItemCard({ data, navId }: ItemCardProps): HTMLElement {
    return (
        <Card
            cssClass="item-card"
            title={data.name}
            navId={navId}
            headerInfos={(
                <>
                    <span>
                        <span class="label">{data.typeLabel}</span>
                        {data.requiresAttunement && <span class="parenthetical"> (req. attunement)</span>}
                    </span>
                    <span>
                        <span class="label">{data.carried} <Backpack /> / {data.stored} <Chest /></span>
                    </span>
                </>
            )}
            content={(
                <>
                    <div class="description">
                        <Raw html={data.description} />
                    </div>
                </>
            )} />
    )
}
