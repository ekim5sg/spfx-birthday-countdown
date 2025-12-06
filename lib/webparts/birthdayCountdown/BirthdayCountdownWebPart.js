// src/webparts/birthdayCountdown/BirthdayCountdownWebPart.ts
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { BirthdayCountdown } from './components/BirthdayCountdown';
var BirthdayCountdownWebPart = /** @class */ (function (_super) {
    __extends(BirthdayCountdownWebPart, _super);
    function BirthdayCountdownWebPart() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BirthdayCountdownWebPart.prototype.render = function () {
        var birthdays = [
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
        var element = React.createElement(BirthdayCountdown, {
            title: this.properties.title || 'NASA Birthday Countdown',
            birthdays: birthdays
        });
        ReactDom.render(element, this.domElement);
    };
    BirthdayCountdownWebPart.prototype.onDispose = function () {
        ReactDom.unmountComponentAtNode(this.domElement);
    };
    Object.defineProperty(BirthdayCountdownWebPart.prototype, "dataVersion", {
        get: function () {
            return Version.parse('1.0');
        },
        enumerable: false,
        configurable: true
    });
    BirthdayCountdownWebPart.prototype.getPropertyPaneConfiguration = function () {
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
    };
    return BirthdayCountdownWebPart;
}(BaseClientSideWebPart));
export default BirthdayCountdownWebPart;
//# sourceMappingURL=BirthdayCountdownWebPart.js.map