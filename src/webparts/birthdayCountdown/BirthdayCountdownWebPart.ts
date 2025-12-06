// src/webparts/birthdayCountdown/BirthdayCountdownWebPart.ts

import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import { BirthdayCountdown } from './components/BirthdayCountdown';
import { IBirthdayCountdownProps } from './components/IBirthdayCountdownProps';
import { IBirthday } from './components/IBirthday';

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

export default class BirthdayCountdownWebPart
  extends BaseClientSideWebPart<IBirthdayCountdownWebPartProps> {

  public render(): void {
    const birthdays: IBirthday[] = [
      {
        name: this.properties.birthday1Name,
        dateString: this.properties.birthday1Date,
        iconUrl: this.properties.birthday1IconUrl
      },
      {
        name: this.properties.birthday2Name,
        dateString: this.properties.birthday2Date,
        iconUrl: this.properties.birthday2IconUrl
      },
      {
        name: this.properties.birthday3Name,
        dateString: this.properties.birthday3Date,
        iconUrl: this.properties.birthday3IconUrl
      },
      {
        name: this.properties.birthday4Name,
        dateString: this.properties.birthday4Date,
        iconUrl: this.properties.birthday4IconUrl
      },
      {
        name: this.properties.birthday5Name,
        dateString: this.properties.birthday5Date,
        iconUrl: this.properties.birthday5IconUrl
      }
    ];

    const element: React.ReactElement<IBirthdayCountdownProps> = React.createElement(
      BirthdayCountdown,
      {
        title: this.properties.title || 'NASA Birthday Countdown',
        birthdays
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: 'Configure the birthdays to track'
          },
          groups: [
            {
              groupName: 'General',
              groupFields: [
                PropertyPaneTextField('title', {
                  label: 'Web part title',
                  placeholder: 'NASA Birthday Countdown'
                })
              ]
            },
            {
              groupName: 'Birthdays (YYYY-MM-DD preferred)',
              groupFields: [
                PropertyPaneTextField('birthday1Name', {
                  label: 'Birthday 1: Name',
                  placeholder: 'Colin'
                }),
                PropertyPaneTextField('birthday1Date', {
                  label: 'Birthday 1: Date (YYYY-MM-DD or MM-DD)',
                  placeholder: '2012-03-05'
                }),
                PropertyPaneTextField('birthday1IconUrl', {
                  label: 'Birthday 1: Icon URL (32x32 PNG)'
                }),

                PropertyPaneTextField('birthday2Name', {
                  label: 'Birthday 2: Name',
                  placeholder: 'Luan'
                }),
                PropertyPaneTextField('birthday2Date', {
                  label: 'Birthday 2: Date (YYYY-MM-DD or MM-DD)',
                  placeholder: '2014-07-14'
                }),
                PropertyPaneTextField('birthday2IconUrl', {
                  label: 'Birthday 2: Icon URL (32x32 PNG)'
                }),

                PropertyPaneTextField('birthday3Name', {
                  label: 'Birthday 3: Name',
                  placeholder: 'Shaira'
                }),
                PropertyPaneTextField('birthday3Date', {
                  label: 'Birthday 3: Date (YYYY-MM-DD or MM-DD)',
                  placeholder: '1985-11-02'
                }),
                PropertyPaneTextField('birthday3IconUrl', {
                  label: 'Birthday 3: Icon URL (32x32 PNG)'
                }),

                PropertyPaneTextField('birthday4Name', {
                  label: 'Birthday 4: Name'
                }),
                PropertyPaneTextField('birthday4Date', {
                  label: 'Birthday 4: Date (YYYY-MM-DD or MM-DD)'
                }),
                PropertyPaneTextField('birthday4IconUrl', {
                  label: 'Birthday 4: Icon URL (32x32 PNG)'
                }),

                PropertyPaneTextField('birthday5Name', {
                  label: 'Birthday 5: Name'
                }),
                PropertyPaneTextField('birthday5Date', {
                  label: 'Birthday 5: Date (YYYY-MM-DD or MM-DD)'
                }),
                PropertyPaneTextField('birthday5IconUrl', {
                  label: 'Birthday 5: Icon URL (32x32 PNG)'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
