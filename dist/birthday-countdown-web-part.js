define("ab785b22-96a1-43f0-a87f-e897aa6aed1c_0.0.1", ["@microsoft/sp-property-pane","@microsoft/sp-core-library","@microsoft/sp-webpart-base","react","react-dom"], function(__WEBPACK_EXTERNAL_MODULE__26ea__, __WEBPACK_EXTERNAL_MODULE_UWqr__, __WEBPACK_EXTERNAL_MODULE_br4S__, __WEBPACK_EXTERNAL_MODULE_cDcd__, __WEBPACK_EXTERNAL_MODULE_faye__) { return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "oOtz");
/******/ })
/************************************************************************/
/******/ ({

/***/ "26ea":
/*!**********************************************!*\
  !*** external "@microsoft/sp-property-pane" ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__26ea__;

/***/ }),

/***/ "6Y5+":
/*!********************************************************************************!*\
  !*** ./lib/webparts/birthdayCountdown/components/BirthdayCountdown.module.css ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var content = __webpack_require__(/*! !../../../../node_modules/@microsoft/spfx-heft-plugins/node_modules/css-loader/dist/cjs.js!../../../../node_modules/postcss-loader/src??postcss!./BirthdayCountdown.module.css */ "sl/q");
var loader = __webpack_require__(/*! ./node_modules/@microsoft/loader-load-themed-styles/node_modules/@microsoft/load-themed-styles/lib/index.js */ "ruv1");

if(typeof content === "string") content = [[module.i, content]];

// add the styles to the DOM
for (var i = 0; i < content.length; i++) loader.loadStyles(content[i][1], true);

if(content.locals) module.exports = content.locals;

/***/ }),

/***/ "Iinr":
/*!************************************************************************************!*\
  !*** ./lib/webparts/birthdayCountdown/components/BirthdayCountdown.module.scss.js ***!
  \************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* tslint:disable */
__webpack_require__(/*! ./BirthdayCountdown.module.css */ "6Y5+");
var styles = {
    birthdayCountdown: 'birthdayCountdown_fbf06c4f',
    header: 'header_fbf06c4f',
    titleRow: 'titleRow_fbf06c4f',
    emoji: 'emoji_fbf06c4f',
    title: 'title_fbf06c4f',
    subtitle: 'subtitle_fbf06c4f',
    cards: 'cards_fbf06c4f',
    emptyState: 'emptyState_fbf06c4f',
    card: 'card_fbf06c4f',
    cardHeader: 'cardHeader_fbf06c4f',
    avatar: 'avatar_fbf06c4f',
    cardHeaderText: 'cardHeaderText_fbf06c4f',
    cardName: 'cardName_fbf06c4f',
    cardDate: 'cardDate_fbf06c4f',
    countdownRow: 'countdownRow_fbf06c4f',
    countdownLabel: 'countdownLabel_fbf06c4f',
    countdownValue: 'countdownValue_fbf06c4f',
    ageRow: 'ageRow_fbf06c4f',
    ageLabel: 'ageLabel_fbf06c4f',
    ageValue: 'ageValue_fbf06c4f',
    progressBarOuter: 'progressBarOuter_fbf06c4f',
    progressBarInner: 'progressBarInner_fbf06c4f',
    errorText: 'errorText_fbf06c4f',
    footerNote: 'footerNote_fbf06c4f',
    footerChip: 'footerChip_fbf06c4f',
    footerChipDot: 'footerChipDot_fbf06c4f'
};
/* harmony default export */ __webpack_exports__["default"] = (styles);
/* tslint:enable */ 


/***/ }),

/***/ "UWqr":
/*!*********************************************!*\
  !*** external "@microsoft/sp-core-library" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_UWqr__;

/***/ }),

/***/ "Z+AG":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@microsoft/spfx-heft-plugins/node_modules/css-loader/dist/runtime/api.js ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (useSourceMap) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item, useSourceMap);

      if (item[2]) {
        return "@media ".concat(item[2], "{").concat(content, "}");
      }

      return content;
    }).join('');
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery) {
    if (typeof modules === 'string') {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, '']];
    }

    var alreadyImportedModules = {};

    for (var i = 0; i < this.length; i++) {
      // eslint-disable-next-line prefer-destructuring
      var id = this[i][0];

      if (id != null) {
        alreadyImportedModules[id] = true;
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = modules[_i]; // skip already imported module
      // this implementation is not 100% perfect for weird media query combinations
      // when a module is imported multiple times with different media queries.
      // I hope this will never occur (Hey this way we have smaller bundles)

      if (item[0] == null || !alreadyImportedModules[item[0]]) {
        if (mediaQuery && !item[2]) {
          item[2] = mediaQuery;
        } else if (mediaQuery) {
          item[2] = "(".concat(item[2], ") and (").concat(mediaQuery, ")");
        }

        list.push(item);
      }
    }
  };

  return list;
};

function cssWithMappingToString(item, useSourceMap) {
  var content = item[1] || ''; // eslint-disable-next-line prefer-destructuring

  var cssMapping = item[3];

  if (!cssMapping) {
    return content;
  }

  if (useSourceMap && typeof btoa === 'function') {
    var sourceMapping = toComment(cssMapping);
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot).concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join('\n');
  }

  return [content].join('\n');
} // Adapted from convert-source-map (MIT)


function toComment(sourceMap) {
  // eslint-disable-next-line no-undef
  var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap))));
  var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
  return "/*# ".concat(data, " */");
}

/***/ }),

/***/ "Z0RZ":
/*!************************************************************************!*\
  !*** ./lib/webparts/birthdayCountdown/components/BirthdayCountdown.js ***!
  \************************************************************************/
/*! exports provided: BirthdayCountdown */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BirthdayCountdown", function() { return BirthdayCountdown; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BirthdayCountdown.module.scss */ "Iinr");
// src/webparts/birthdayCountdown/components/BirthdayCountdown.tsx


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
var BirthdayCountdown = function (props) {
    var title = props.title, birthdays = props.birthdays;
    var _a = react__WEBPACK_IMPORTED_MODULE_0__["useState"](new Date()), now = _a[0], setNow = _a[1];
    react__WEBPACK_IMPORTED_MODULE_0__["useEffect"](function () {
        var id = window.setInterval(function () {
            setNow(new Date());
        }, TICK_MS);
        return function () { return window.clearInterval(id); };
    }, []);
    var countdowns = react__WEBPACK_IMPORTED_MODULE_0__["useMemo"](function () {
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
    return (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].birthdayCountdown },
        react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].header },
            react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].titleRow },
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].emoji }, "\uD83D\uDE80"),
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("h2", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].title }, title || 'NASA Birthday Countdown')),
            react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].subtitle }, "Tracking upcoming launch windows for your favorite humans.")),
        react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].cards },
            countdowns.length === 0 && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].emptyState },
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("p", null,
                    "No birthdays configured yet. Edit the web part and add up to 5 birthdays.",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("br", null),
                    "Recommended format: ",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("strong", null, "YYYY-MM-DD"),
                    " (for example",
                    ' ',
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("code", null, "2012-03-05"),
                    ") so we can show the age they're turning.",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("br", null),
                    "Also supports ",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("strong", null, "MM-DD"),
                    " (for example ",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("code", null, "03-05"),
                    "), but age turning won't be displayed."))),
            countdowns.map(function (c, index) { return (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { key: index, className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].card },
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].cardHeader },
                    c.iconUrl && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].avatar },
                        react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("img", { src: c.iconUrl, alt: c.name }))),
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].cardHeaderText },
                        react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].cardName }, c.name),
                        c.targetDate && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].cardDate }, c.targetDate.toLocaleDateString(undefined, {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        }))))),
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].countdownRow },
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].countdownLabel }, "Time until birthday:"),
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].countdownValue }, formatRemaining(c.remainingMs))),
                c.ageTurning !== null && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].ageRow },
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].ageLabel }, "Age turning:"),
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].ageValue }, c.ageTurning))),
                c.remainingMs !== null && c.remainingMs > 0 && c.targetDate && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].progressBarOuter, "aria-hidden": "true" }, (function () {
                    // NASA-style orbit progress: one year orbit around the sun
                    var startYear = c.targetDate.getFullYear() - 1;
                    var start = new Date(startYear, c.targetDate.getMonth(), c.targetDate.getDate(), 0, 0, 0, 0).getTime();
                    var end = c.targetDate.getTime();
                    var span = end - start;
                    var elapsed = now.getTime() - start;
                    var pct = Math.min(100, Math.max(0, (elapsed / span) * 100));
                    return (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].progressBarInner, style: { width: "".concat(pct, "%") } }));
                })())),
                c.remainingMs === null && (react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].errorText },
                    "Invalid date format. Use ",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("strong", null, "YYYY-MM-DD"),
                    " (preferred) or",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("strong", null, " MM-DD"),
                    ". Example: ",
                    react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("code", null, "2012-07-14"),
                    ".")))); })),
        react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("div", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].footerNote },
            react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].footerChip },
                react__WEBPACK_IMPORTED_MODULE_0__["createElement"]("span", { className: _BirthdayCountdown_module_scss__WEBPACK_IMPORTED_MODULE_1__["default"].footerChipDot }),
                "NASA-inspired UI \u2013 birthdays as mission launch days"))));
};


/***/ }),

/***/ "br4S":
/*!*********************************************!*\
  !*** external "@microsoft/sp-webpart-base" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_br4S__;

/***/ }),

/***/ "cDcd":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_cDcd__;

/***/ }),

/***/ "faye":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_faye__;

/***/ }),

/***/ "oOtz":
/*!********************************************************************!*\
  !*** ./lib/webparts/birthdayCountdown/BirthdayCountdownWebPart.js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "faye");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _microsoft_sp_core_library__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @microsoft/sp-core-library */ "UWqr");
/* harmony import */ var _microsoft_sp_core_library__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_microsoft_sp_core_library__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @microsoft/sp-property-pane */ "26ea");
/* harmony import */ var _microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _microsoft_sp_webpart_base__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @microsoft/sp-webpart-base */ "br4S");
/* harmony import */ var _microsoft_sp_webpart_base__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_microsoft_sp_webpart_base__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_BirthdayCountdown__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/BirthdayCountdown */ "Z0RZ");
// src/webparts/birthdayCountdown/BirthdayCountdownWebPart.ts
var __extends = (undefined && undefined.__extends) || (function () {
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
        var element = react__WEBPACK_IMPORTED_MODULE_0__["createElement"](_components_BirthdayCountdown__WEBPACK_IMPORTED_MODULE_5__["BirthdayCountdown"], {
            title: this.properties.title || 'NASA Birthday Countdown',
            birthdays: birthdays
        });
        react_dom__WEBPACK_IMPORTED_MODULE_1__["render"](element, this.domElement);
    };
    BirthdayCountdownWebPart.prototype.onDispose = function () {
        react_dom__WEBPACK_IMPORTED_MODULE_1__["unmountComponentAtNode"](this.domElement);
    };
    Object.defineProperty(BirthdayCountdownWebPart.prototype, "dataVersion", {
        get: function () {
            return _microsoft_sp_core_library__WEBPACK_IMPORTED_MODULE_2__["Version"].parse('1.0');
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
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('title', {
                                    label: 'Web part title',
                                    placeholder: 'NASA Birthday Countdown'
                                })
                            ]
                        },
                        {
                            groupName: 'Birthdays (YYYY-MM-DD preferred)',
                            groupFields: [
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday1Name', {
                                    label: 'Birthday 1: Name',
                                    placeholder: 'Colin'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday1Date', {
                                    label: 'Birthday 1: Date (YYYY-MM-DD or MM-DD)',
                                    placeholder: '2012-03-05'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday1IconUrl', {
                                    label: 'Birthday 1: Icon URL (32x32 PNG)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday2Name', {
                                    label: 'Birthday 2: Name',
                                    placeholder: 'Luan'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday2Date', {
                                    label: 'Birthday 2: Date (YYYY-MM-DD or MM-DD)',
                                    placeholder: '2014-07-14'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday2IconUrl', {
                                    label: 'Birthday 2: Icon URL (32x32 PNG)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday3Name', {
                                    label: 'Birthday 3: Name',
                                    placeholder: 'Shaira'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday3Date', {
                                    label: 'Birthday 3: Date (YYYY-MM-DD or MM-DD)',
                                    placeholder: '1985-11-02'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday3IconUrl', {
                                    label: 'Birthday 3: Icon URL (32x32 PNG)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday4Name', {
                                    label: 'Birthday 4: Name'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday4Date', {
                                    label: 'Birthday 4: Date (YYYY-MM-DD or MM-DD)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday4IconUrl', {
                                    label: 'Birthday 4: Icon URL (32x32 PNG)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday5Name', {
                                    label: 'Birthday 5: Name'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday5Date', {
                                    label: 'Birthday 5: Date (YYYY-MM-DD or MM-DD)'
                                }),
                                Object(_microsoft_sp_property_pane__WEBPACK_IMPORTED_MODULE_3__["PropertyPaneTextField"])('birthday5IconUrl', {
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
}(_microsoft_sp_webpart_base__WEBPACK_IMPORTED_MODULE_4__["BaseClientSideWebPart"]));
/* harmony default export */ __webpack_exports__["default"] = (BirthdayCountdownWebPart);


/***/ }),

/***/ "ruv1":
/*!*******************************************************************************************************************!*\
  !*** ./node_modules/@microsoft/loader-load-themed-styles/node_modules/@microsoft/load-themed-styles/lib/index.js ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global) {
// Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the MIT license.
// See LICENSE in the project root for license information.
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitStyles = exports.detokenize = exports.clearStyles = exports.loadTheme = exports.flush = exports.configureRunMode = exports.configureLoadStyles = exports.loadStyles = void 0;
// Store the theming state in __themeState__ global scope for reuse in the case of duplicate
// load-themed-styles hosted on the page.
var _root = typeof window === 'undefined' ? global : window; // eslint-disable-line @typescript-eslint/no-explicit-any
// Nonce string to inject into script tag if one provided. This is used in CSP (Content Security Policy).
var _styleNonce = _root && _root.CSPSettings && _root.CSPSettings.nonce;
var _themeState = initializeThemeState();
/**
 * Matches theming tokens. For example, "[theme: themeSlotName, default: #FFF]" (including the quotes).
 */
var _themeTokenRegex = /[\'\"]\[theme:\s*(\w+)\s*(?:\,\s*default:\s*([\\"\']?[\.\,\(\)\#\-\s\w]*[\.\,\(\)\#\-\w][\"\']?))?\s*\][\'\"]/g;
var now = function () {
    return typeof performance !== 'undefined' && !!performance.now ? performance.now() : Date.now();
};
function measure(func) {
    var start = now();
    func();
    var end = now();
    _themeState.perf.duration += end - start;
}
/**
 * initialize global state object
 */
function initializeThemeState() {
    var state = _root.__themeState__ || {
        theme: undefined,
        lastStyleElement: undefined,
        registeredStyles: []
    };
    if (!state.runState) {
        state = __assign(__assign({}, state), { perf: {
                count: 0,
                duration: 0
            }, runState: {
                flushTimer: 0,
                mode: 0 /* Mode.sync */,
                buffer: []
            } });
    }
    if (!state.registeredThemableStyles) {
        state = __assign(__assign({}, state), { registeredThemableStyles: [] });
    }
    _root.__themeState__ = state;
    return state;
}
/**
 * Loads a set of style text. If it is registered too early, we will register it when the window.load
 * event is fired.
 * @param {string | ThemableArray} styles Themable style text to register.
 * @param {boolean} loadAsync When true, always load styles in async mode, irrespective of current sync mode.
 */
function loadStyles(styles, loadAsync) {
    if (loadAsync === void 0) { loadAsync = false; }
    measure(function () {
        var styleParts = Array.isArray(styles) ? styles : splitStyles(styles);
        var _a = _themeState.runState, mode = _a.mode, buffer = _a.buffer, flushTimer = _a.flushTimer;
        if (loadAsync || mode === 1 /* Mode.async */) {
            buffer.push(styleParts);
            if (!flushTimer) {
                _themeState.runState.flushTimer = asyncLoadStyles();
            }
        }
        else {
            applyThemableStyles(styleParts);
        }
    });
}
exports.loadStyles = loadStyles;
/**
 * Allows for customizable loadStyles logic. e.g. for server side rendering application
 * @param {(processedStyles: string, rawStyles?: string | ThemableArray) => void}
 * a loadStyles callback that gets called when styles are loaded or reloaded
 */
function configureLoadStyles(loadStylesFn) {
    _themeState.loadStyles = loadStylesFn;
}
exports.configureLoadStyles = configureLoadStyles;
/**
 * Configure run mode of load-themable-styles
 * @param mode load-themable-styles run mode, async or sync
 */
function configureRunMode(mode) {
    _themeState.runState.mode = mode;
}
exports.configureRunMode = configureRunMode;
/**
 * external code can call flush to synchronously force processing of currently buffered styles
 */
function flush() {
    measure(function () {
        var styleArrays = _themeState.runState.buffer.slice();
        _themeState.runState.buffer = [];
        var mergedStyleArray = [].concat.apply([], styleArrays);
        if (mergedStyleArray.length > 0) {
            applyThemableStyles(mergedStyleArray);
        }
    });
}
exports.flush = flush;
/**
 * register async loadStyles
 */
function asyncLoadStyles() {
    return setTimeout(function () {
        _themeState.runState.flushTimer = 0;
        flush();
    }, 0);
}
/**
 * Loads a set of style text. If it is registered too early, we will register it when the window.load event
 * is fired.
 * @param {string} styleText Style to register.
 * @param {IStyleRecord} styleRecord Existing style record to re-apply.
 */
function applyThemableStyles(stylesArray, styleRecord) {
    if (_themeState.loadStyles) {
        _themeState.loadStyles(resolveThemableArray(stylesArray).styleString, stylesArray);
    }
    else {
        registerStyles(stylesArray);
    }
}
/**
 * Registers a set theme tokens to find and replace. If styles were already registered, they will be
 * replaced.
 * @param {theme} theme JSON object of theme tokens to values.
 */
function loadTheme(theme) {
    _themeState.theme = theme;
    // reload styles.
    reloadStyles();
}
exports.loadTheme = loadTheme;
/**
 * Clear already registered style elements and style records in theme_State object
 * @param option - specify which group of registered styles should be cleared.
 * Default to be both themable and non-themable styles will be cleared
 */
function clearStyles(option) {
    if (option === void 0) { option = 3 /* ClearStyleOptions.all */; }
    if (option === 3 /* ClearStyleOptions.all */ || option === 2 /* ClearStyleOptions.onlyNonThemable */) {
        clearStylesInternal(_themeState.registeredStyles);
        _themeState.registeredStyles = [];
    }
    if (option === 3 /* ClearStyleOptions.all */ || option === 1 /* ClearStyleOptions.onlyThemable */) {
        clearStylesInternal(_themeState.registeredThemableStyles);
        _themeState.registeredThemableStyles = [];
    }
}
exports.clearStyles = clearStyles;
function clearStylesInternal(records) {
    records.forEach(function (styleRecord) {
        var styleElement = styleRecord && styleRecord.styleElement;
        if (styleElement && styleElement.parentElement) {
            styleElement.parentElement.removeChild(styleElement);
        }
    });
}
/**
 * Reloads styles.
 */
function reloadStyles() {
    if (_themeState.theme) {
        var themableStyles = [];
        for (var _i = 0, _a = _themeState.registeredThemableStyles; _i < _a.length; _i++) {
            var styleRecord = _a[_i];
            themableStyles.push(styleRecord.themableStyle);
        }
        if (themableStyles.length > 0) {
            clearStyles(1 /* ClearStyleOptions.onlyThemable */);
            applyThemableStyles([].concat.apply([], themableStyles));
        }
    }
}
/**
 * Find theme tokens and replaces them with provided theme values.
 * @param {string} styles Tokenized styles to fix.
 */
function detokenize(styles) {
    if (styles) {
        styles = resolveThemableArray(splitStyles(styles)).styleString;
    }
    return styles;
}
exports.detokenize = detokenize;
/**
 * Resolves ThemingInstruction objects in an array and joins the result into a string.
 * @param {ThemableArray} splitStyleArray ThemableArray to resolve and join.
 */
function resolveThemableArray(splitStyleArray) {
    var theme = _themeState.theme;
    var themable = false;
    // Resolve the array of theming instructions to an array of strings.
    // Then join the array to produce the final CSS string.
    var resolvedArray = (splitStyleArray || []).map(function (currentValue) {
        var themeSlot = currentValue.theme;
        if (themeSlot) {
            themable = true;
            // A theming annotation. Resolve it.
            var themedValue = theme ? theme[themeSlot] : undefined;
            var defaultValue = currentValue.defaultValue || 'inherit';
            // Warn to console if we hit an unthemed value even when themes are provided, but only if "DEBUG" is true.
            // Allow the themedValue to be undefined to explicitly request the default value.
            if (theme &&
                !themedValue &&
                console &&
                !(themeSlot in theme) &&
                "boolean" !== 'undefined' &&
                true) {
                console.warn("Theming value not provided for \"".concat(themeSlot, "\". Falling back to \"").concat(defaultValue, "\"."));
            }
            return themedValue || defaultValue;
        }
        else {
            // A non-themable string. Preserve it.
            return currentValue.rawString;
        }
    });
    return {
        styleString: resolvedArray.join(''),
        themable: themable
    };
}
/**
 * Split tokenized CSS into an array of strings and theme specification objects
 * @param {string} styles Tokenized styles to split.
 */
function splitStyles(styles) {
    var result = [];
    if (styles) {
        var pos = 0; // Current position in styles.
        var tokenMatch = void 0;
        while ((tokenMatch = _themeTokenRegex.exec(styles))) {
            var matchIndex = tokenMatch.index;
            if (matchIndex > pos) {
                result.push({
                    rawString: styles.substring(pos, matchIndex)
                });
            }
            result.push({
                theme: tokenMatch[1],
                defaultValue: tokenMatch[2] // May be undefined
            });
            // index of the first character after the current match
            pos = _themeTokenRegex.lastIndex;
        }
        // Push the rest of the string after the last match.
        result.push({
            rawString: styles.substring(pos)
        });
    }
    return result;
}
exports.splitStyles = splitStyles;
/**
 * Registers a set of style text. If it is registered too early, we will register it when the
 * window.load event is fired.
 * @param {ThemableArray} styleArray Array of IThemingInstruction objects to register.
 * @param {IStyleRecord} styleRecord May specify a style Element to update.
 */
function registerStyles(styleArray) {
    if (typeof document === 'undefined') {
        return;
    }
    var head = document.getElementsByTagName('head')[0];
    var styleElement = document.createElement('style');
    var _a = resolveThemableArray(styleArray), styleString = _a.styleString, themable = _a.themable;
    styleElement.setAttribute('data-load-themed-styles', 'true');
    if (_styleNonce) {
        styleElement.setAttribute('nonce', _styleNonce);
    }
    styleElement.appendChild(document.createTextNode(styleString));
    _themeState.perf.count++;
    head.appendChild(styleElement);
    var ev = document.createEvent('HTMLEvents');
    ev.initEvent('styleinsert', true /* bubbleEvent */, false /* cancelable */);
    ev.args = {
        newStyle: styleElement
    };
    document.dispatchEvent(ev);
    var record = {
        styleElement: styleElement,
        themableStyle: styleArray
    };
    if (themable) {
        _themeState.registeredThemableStyles.push(record);
    }
    else {
        _themeState.registeredStyles.push(record);
    }
}
//# sourceMappingURL=index.js.map
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../../../sp-build-web/node_modules/webpack/buildin/global.js */ "vicT")))

/***/ }),

/***/ "sl/q":
/*!***********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@microsoft/spfx-heft-plugins/node_modules/css-loader/dist/cjs.js!./node_modules/postcss-loader/src??postcss!./lib/webparts/birthdayCountdown/components/BirthdayCountdown.module.css ***!
  \***********************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/@microsoft/spfx-heft-plugins/node_modules/css-loader/dist/runtime/api.js */ "Z+AG")(false);
// Module
exports.push([module.i, ".birthdayCountdown_fbf06c4f{position:relative;background:radial-gradient(circle at top,#1e3a8a 0,#020617 45%,#020617 100%);color:#f9fafb;padding:16px 20px;border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.55);font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;overflow:hidden}.birthdayCountdown_fbf06c4f:before{content:\"\";position:absolute;inset:0;opacity:.45;background-image:radial-gradient(circle at 10% 20%,hsla(0,0%,100%,.22) 0,transparent 3px),radial-gradient(circle at 75% 30%,hsla(0,0%,100%,.18) 0,transparent 3px),radial-gradient(circle at 40% 80%,hsla(0,0%,100%,.15) 0,transparent 3px);pointer-events:none}.header_fbf06c4f{position:relative;margin-bottom:16px}.titleRow_fbf06c4f{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.emoji_fbf06c4f{font-size:26px;filter:drop-shadow(0 0 6px rgba(253,224,71,.8))}.title_fbf06c4f{margin:0;font-size:22px;font-weight:700;letter-spacing:.02em}.subtitle_fbf06c4f{margin:4px 0 0 0;font-size:13px;color:#cbd5f5}.cards_fbf06c4f{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;z-index:1}.emptyState_fbf06c4f{border-radius:14px;border:1px dashed rgba(191,219,254,.7);padding:14px;font-size:13px;color:#e5e7eb;background:rgba(15,23,42,.55);backdrop-filter:blur(6px)}.emptyState_fbf06c4f code{background:rgba(15,23,42,.9);padding:1px 4px;border-radius:4px;font-size:12px}.card_fbf06c4f{background:linear-gradient(145deg,rgba(15,23,42,.96),rgba(15,23,42,.85));border-radius:16px;padding:12px 14px;border:1px solid rgba(148,163,184,.6);display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:6px;box-shadow:0 12px 25px rgba(15,23,42,.9)}.cardHeader_fbf06c4f{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:10px}.avatar_fbf06c4f{width:32px;height:32px;border-radius:999px;overflow:hidden;border:1px solid rgba(248,250,252,.6);-ms-flex-negative:0;flex-shrink:0;background:radial-gradient(circle at 30% 30%,#f9fafb 0,#0f172a 55%)}.avatar_fbf06c4f img{width:100%;height:100%;object-fit:cover}.cardHeaderText_fbf06c4f{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:2px}.cardName_fbf06c4f{font-weight:600;font-size:15px}.cardDate_fbf06c4f{font-size:12px;color:#9ca3af}.countdownRow_fbf06c4f{display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-align:baseline;align-items:baseline;margin-top:4px}.countdownLabel_fbf06c4f{font-size:12px;color:#9ca3af}.countdownValue_fbf06c4f{font-size:14px;font-weight:600;color:#fbbf24;text-shadow:0 0 6px rgba(250,204,21,.7)}.ageRow_fbf06c4f{display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-align:baseline;align-items:baseline;margin-top:2px}.ageLabel_fbf06c4f{font-size:12px;color:#9ca3af}.ageValue_fbf06c4f{font-size:14px;font-weight:600;color:#34d399}.progressBarOuter_fbf06c4f{margin-top:8px;width:100%;height:6px;border-radius:999px;background:rgba(15,23,42,.85);overflow:hidden;box-shadow:0 0 8px rgba(59,130,246,.7)}.progressBarInner_fbf06c4f{height:100%;border-radius:inherit;background:linear-gradient(90deg,#4ade80,#facc15,#fb923c,#f97316);transition:width .3s ease-out}.errorText_fbf06c4f{margin-top:6px;font-size:11px;color:#fecaca}.footerNote_fbf06c4f{position:relative;margin-top:12px;display:-ms-flexbox;display:flex;-ms-flex-pack:start;justify-content:flex-start}.footerChip_fbf06c4f{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:6px;padding:4px 10px;font-size:11px;border-radius:999px;border:1px solid rgba(191,219,254,.7);background:rgba(15,23,42,.8);color:#e5e7eb;backdrop-filter:blur(6px)}.footerChipDot_fbf06c4f{width:6px;height:6px;border-radius:999px;background:#22c55e;box-shadow:0 0 8px rgba(34,197,94,.9)}", ""]);


/***/ }),

/***/ "vicT":
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ })

/******/ })});;
//# sourceMappingURL=birthday-countdown-web-part.js.map