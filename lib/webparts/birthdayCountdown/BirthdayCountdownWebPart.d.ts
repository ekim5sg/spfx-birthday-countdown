import { Version } from '@microsoft/sp-core-library';
import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
export interface IBirthdayCountdownWebPartProps {
    title: string;
    birthday1Name: string;
    birthday1Date: string;
    birthday1IconUrl: string;
    birthday2Name: string;
    birthday2Date: string;
    birthday2IconUrl: string;
    birthday3Name: string;
    birthday3Date: string;
    birthday3IconUrl: string;
    birthday4Name: string;
    birthday4Date: string;
    birthday4IconUrl: string;
    birthday5Name: string;
    birthday5Date: string;
    birthday5IconUrl: string;
}
export default class BirthdayCountdownWebPart extends BaseClientSideWebPart<IBirthdayCountdownWebPartProps> {
    render(): void;
    protected onDispose(): void;
    protected get dataVersion(): Version;
    protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration;
}
//# sourceMappingURL=BirthdayCountdownWebPart.d.ts.map