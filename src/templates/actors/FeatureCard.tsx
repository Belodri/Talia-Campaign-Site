import { Raw } from "../../jsx/raw.mts";
import { Card } from "../reusable/Card";

interface FeatureCardProps {
    data: JsonSchema.FeatureData;
    navId: string;
}

export function FeatureCard({ data, navId }: FeatureCardProps): HTMLElement {
    return (
        <Card
            cssClass="feature-card"
            title={data.name}
            navId={navId}
            headerInfos={(
                <>
                    <span>{data.requirements}</span>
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
