import { isEmpty } from "../../utils/utils.mts";
import { Card } from "../reusable/Card";
import { formatMutators } from "./formatters.mts";
import { TitledList } from "../reusable/TitledList";

interface EffectCardProps {
    data: JsonSchema.SettlementEffectData;
    navId: string;
}

export function EffectCard({ data, navId }: EffectCardProps): HTMLElement {
    const mutatorLabels = formatMutators(data.effects);

    return (
        <Card
            cssClass="building-card"
            navId={navId}
            title={data.name}
            headerInfos={(<>
                {data.remainingDays > 0 && data.remainingDays < 365
                    && <span>{data.remainingDays} days remaining</span>}
            </>)}
            content={(<>
                <div class="description">
                    <p class="quote">{data.flavorText}</p>
                </div>
                <div class="stats">
                    {!isEmpty(mutatorLabels) && <TitledList title="Grants" itemContents={mutatorLabels} />}
                </div>
            </>)} 
        />
    );
}
