// src/webparts/birthdayCountdown/components/BirthdayCountdown.tsx
import * as React from 'react';
import styles from './BirthdayCountdown.module.scss';
var TICK_MS = 1000;
// Parse a birthday string and compute:
// - the next birthday date (this year or next)
// - the birth year (if present)
function getBirthdayInfo(dateString, now) {
    if (!dateString) {
        return { targetDate: null, birthYear: null };
    }
    var sanitized = dateString.trim();
    var parts = sanitized.split(/[-/]/); // accept '-' or '/'
    var year = null;
    var month = null;
    var day = null;
    if (parts.length === 3) {
        // Try to interpret as YYYY-MM-DD first (recommended)
        var p0 = Number(parts[0]);
        var p1 = Number(parts[1]);
        var p2 = Number(parts[2]);
        if (!isNaN(p0) && p0 > 31) {
            // YYYY-MM-DD
            year = p0;
            month = p1;
            day = p2;
        }
        else if (!isNaN(p2) && p2 > 31) {
            // MM-DD-YYYY
            year = p2;
            month = p0;
            day = p1;
        }
        else {
            // Ambiguous; treat as MM-DD with no birth year info
            year = null;
            month = p0;
            day = p1;
        }
    }
    else if (parts.length === 2) {
        // MM-DD (no year)
        month = Number(parts[0]);
        day = Number(parts[1]);
    }
    else {
        return { targetDate: null, birthYear: null };
    }
    if (month === null || day === null ||
        isNaN(month) || isNaN(day) ||
        month < 1 || month > 12 ||
        day < 1 || day > 31) {
        return { targetDate: null, birthYear: year };
    }
    var currentYear = now.getFullYear();
    var candidate = new Date(currentYear, month - 1, day, 0, 0, 0, 0);
    if (candidate.getTime() < now.getTime()) {
        candidate = new Date(currentYear + 1, month - 1, day, 0, 0, 0, 0);
    }
    return { targetDate: candidate, birthYear: year };
}
function formatRemaining(ms) {
    if (ms === null || ms <= 0) {
        return '🎉 Today!';
    }
    var totalSeconds = Math.floor(ms / 1000);
    var days = Math.floor(totalSeconds / (24 * 3600));
    var hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    if (days > 0) {
        return "".concat(days, " day").concat(days !== 1 ? 's' : '', " ").concat(hours, "h ").concat(minutes, "m ").concat(seconds, "s");
    }
    if (hours > 0 || minutes > 0) {
        return "".concat(hours, "h ").concat(minutes, "m ").concat(seconds, "s");
    }
    return "".concat(seconds, "s");
}
export var BirthdayCountdown = function (props) {
    var title = props.title, birthdays = props.birthdays;
    var _a = React.useState(new Date()), now = _a[0], setNow = _a[1];
    React.useEffect(function () {
        var id = window.setInterval(function () {
            setNow(new Date());
        }, TICK_MS);
        return function () { return window.clearInterval(id); };
    }, []);
    var countdowns = React.useMemo(function () {
        return (birthdays || [])
            .filter(function (b) { return b && (b.name || b.dateString); })
            .map(function (b) {
            var _a = getBirthdayInfo(b.dateString, now), targetDate = _a.targetDate, birthYear = _a.birthYear;
            var remainingMs = targetDate ? (targetDate.getTime() - now.getTime()) : null;
            var ageTurning = null;
            if (birthYear !== null && targetDate) {
                ageTurning = targetDate.getFullYear() - birthYear;
                if (ageTurning < 0) {
                    ageTurning = null;
                }
            }
            return {
                name: b.name || 'Unnamed',
                targetDate: targetDate,
                remainingMs: remainingMs,
                ageTurning: ageTurning,
                iconUrl: b.iconUrl
            };
        })
            // Sort by closest upcoming birthday
            .sort(function (a, b) {
            if (a.remainingMs === null && b.remainingMs === null)
                return 0;
            if (a.remainingMs === null)
                return 1;
            if (b.remainingMs === null)
                return -1;
            return a.remainingMs - b.remainingMs;
        });
    }, [birthdays, now]);
    return (React.createElement("div", { className: styles.birthdayCountdown },
        React.createElement("div", { className: styles.header },
            React.createElement("div", { className: styles.titleRow },
                React.createElement("span", { className: styles.emoji }, "\uD83D\uDE80"),
                React.createElement("h2", { className: styles.title }, title || 'NASA Birthday Countdown')),
            React.createElement("p", { className: styles.subtitle }, "Tracking upcoming launch windows for your favorite humans.")),
        React.createElement("div", { className: styles.cards },
            countdowns.length === 0 && (React.createElement("div", { className: styles.emptyState },
                React.createElement("p", null,
                    "No birthdays configured yet. Edit the web part and add up to 5 birthdays.",
                    React.createElement("br", null),
                    "Recommended format: ",
                    React.createElement("strong", null, "YYYY-MM-DD"),
                    " (for example",
                    ' ',
                    React.createElement("code", null, "2012-03-05"),
                    ") so we can show the age they're turning.",
                    React.createElement("br", null),
                    "Also supports ",
                    React.createElement("strong", null, "MM-DD"),
                    " (for example ",
                    React.createElement("code", null, "03-05"),
                    "), but age turning won't be displayed."))),
            countdowns.map(function (c, index) { return (React.createElement("div", { key: index, className: styles.card },
                React.createElement("div", { className: styles.cardHeader },
                    c.iconUrl && (React.createElement("div", { className: styles.avatar },
                        React.createElement("img", { src: c.iconUrl, alt: c.name }))),
                    React.createElement("div", { className: styles.cardHeaderText },
                        React.createElement("span", { className: styles.cardName }, c.name),
                        c.targetDate && (React.createElement("span", { className: styles.cardDate }, c.targetDate.toLocaleDateString(undefined, {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        }))))),
                React.createElement("div", { className: styles.countdownRow },
                    React.createElement("span", { className: styles.countdownLabel }, "Time until birthday:"),
                    React.createElement("span", { className: styles.countdownValue }, formatRemaining(c.remainingMs))),
                c.ageTurning !== null && (React.createElement("div", { className: styles.ageRow },
                    React.createElement("span", { className: styles.ageLabel }, "Age turning:"),
                    React.createElement("span", { className: styles.ageValue }, c.ageTurning))),
                c.remainingMs !== null && c.remainingMs > 0 && c.targetDate && (React.createElement("div", { className: styles.progressBarOuter, "aria-hidden": "true" }, (function () {
                    // NASA-style orbit progress: one year orbit around the sun
                    var startYear = c.targetDate.getFullYear() - 1;
                    var start = new Date(startYear, c.targetDate.getMonth(), c.targetDate.getDate(), 0, 0, 0, 0).getTime();
                    var end = c.targetDate.getTime();
                    var span = end - start;
                    var elapsed = now.getTime() - start;
                    var pct = Math.min(100, Math.max(0, (elapsed / span) * 100));
                    return (React.createElement("div", { className: styles.progressBarInner, style: { width: "".concat(pct, "%") } }));
                })())),
                c.remainingMs === null && (React.createElement("div", { className: styles.errorText },
                    "Invalid date format. Use ",
                    React.createElement("strong", null, "YYYY-MM-DD"),
                    " (preferred) or",
                    React.createElement("strong", null, " MM-DD"),
                    ". Example: ",
                    React.createElement("code", null, "2012-07-14"),
                    ".")))); })),
        React.createElement("div", { className: styles.footerNote },
            React.createElement("span", { className: styles.footerChip },
                React.createElement("span", { className: styles.footerChipDot }),
                "NASA-inspired UI \u2013 birthdays as mission launch days"))));
};
//# sourceMappingURL=BirthdayCountdown.js.map