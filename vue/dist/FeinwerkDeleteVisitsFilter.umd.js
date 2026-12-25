(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("CoreHome"), require("vue"), require("CorePluginsAdmin"), require("SegmentEditor"));
	else if(typeof define === 'function' && define.amd)
		define(["CoreHome", , "CorePluginsAdmin", "SegmentEditor"], factory);
	else if(typeof exports === 'object')
		exports["FeinwerkDeleteVisitsFilter"] = factory(require("CoreHome"), require("vue"), require("CorePluginsAdmin"), require("SegmentEditor"));
	else
		root["FeinwerkDeleteVisitsFilter"] = factory(root["CoreHome"], root["Vue"], root["CorePluginsAdmin"], root["SegmentEditor"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__19dc__, __WEBPACK_EXTERNAL_MODULE__8bbf__, __WEBPACK_EXTERNAL_MODULE_a5a2__, __WEBPACK_EXTERNAL_MODULE_f06f__) {
return /******/ (function(modules) { // webpackBootstrap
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
/******/ 	__webpack_require__.p = "plugins/FeinwerkDeleteVisitsFilter/vue/dist/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fae3");
/******/ })
/************************************************************************/
/******/ ({

/***/ "19dc":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__19dc__;

/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "a5a2":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_a5a2__;

/***/ }),

/***/ "f06f":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE_f06f__;

/***/ }),

/***/ "fae3":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, "Manage", function() { return /* reexport */ Manage; });

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (false) { var getCurrentScript; }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.vue?vue&type=template&id=e3fea162

const _hoisted_1 = {
  class: "fwdvf-manage"
};
const _hoisted_2 = {
  class: "fwdvf-tabs",
  role: "tablist"
};
const _hoisted_3 = ["id", "aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_ContentBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ContentBlock");
  const _component_RunningJobs = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("RunningJobs");
  const _component_DeleteTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("DeleteTab");
  const _component_HistoryTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("HistoryTab");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ContentBlock, {
    "content-title": _ctx.translate('FeinwerkDeleteVisitsFilter_PageTitle')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_PageDescription')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Alert, {
      severity: "warning"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Warning')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_WarningText')), 1)]),
      _: 1
    })]),
    _: 1
  }, 8, ["content-title"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_RunningJobs, {
    "site-names": _ctx.siteNames,
    "background-budget": _ctx.backgroundBudget,
    "reports-by-cron-only": _ctx.reportsByCronOnly,
    "open-reports": _ctx.openReports,
    "raw-data-first-day": _ctx.rawDataFirstDay,
    onShowHistory: _cache[0] || (_cache[0] = $event => _ctx.setTab('history'))
  }, null, 8, ["site-names", "background-budget", "reports-by-cron-only", "open-reports", "raw-data-first-day"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.tabs, (item, index) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      id: `fwdvf-tab-${item.id}`,
      key: item.id,
      type: "button",
      role: "tab",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwdvf-tab", {
        'fwdvf-tab-active': _ctx.tab === item.id
      }]),
      "aria-selected": _ctx.tab === item.id ? 'true' : 'false',
      "aria-controls": _ctx.panelId(item.id),
      tabindex: _ctx.tab === item.id ? 0 : -1,
      onClick: $event => _ctx.setTab(item.id),
      onKeydown: [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.moveTab(index, -1), ["prevent"]), ["left"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.moveTab(index, 1), ["prevent"]), ["right"])]
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.label), 43, _hoisted_3);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_DeleteTab, {
    id: "fwdvf-panel-delete",
    role: "tabpanel",
    "aria-labelledby": "fwdvf-tab-delete",
    "initial-site-id": _ctx.initialSiteId,
    "site-names": _ctx.siteNames,
    "confirm-threshold": _ctx.confirmThreshold,
    "default-batch-size": _ctx.defaultBatchSize,
    "reports-by-cron-only": _ctx.reportsByCronOnly,
    "fast-copy": _ctx.fastCopy,
    template: _ctx.template
  }, null, 8, ["initial-site-id", "site-names", "confirm-threshold", "default-batch-size", "reports-by-cron-only", "fast-copy", "template"]), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.tab === 'delete']]), _ctx.tab === 'history' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_HistoryTab, {
    key: 0,
    id: "fwdvf-panel-history",
    role: "tabpanel",
    "aria-labelledby": "fwdvf-tab-history",
    "site-names": _ctx.siteNames,
    "reports-by-cron-only": _ctx.reportsByCronOnly,
    "open-reports": _ctx.openReports,
    onUseTemplate: _cache[1] || (_cache[1] = $event => _ctx.useTemplate($event))
  }, null, 8, ["site-names", "reports-by-cron-only", "open-reports"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FeedbackBar, {
    topic: "delete_visits",
    question: _ctx.translate('FeinwerkDeleteVisitsFilter_FeedbackQuestion_delete_visits'),
    feedback: _ctx.feedback
  }, null, 8, ["question", "feedback"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.vue?vue&type=template&id=e3fea162

// EXTERNAL MODULE: external "CoreHome"
var external_CoreHome_ = __webpack_require__("19dc");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DeleteTab.vue?vue&type=template&id=38b8677d

const DeleteTabvue_type_template_id_38b8677d_hoisted_1 = {
  class: "fwdvf-delete"
};
const DeleteTabvue_type_template_id_38b8677d_hoisted_2 = {
  class: "fwdvf-advanced"
};
const DeleteTabvue_type_template_id_38b8677d_hoisted_3 = {
  "aria-live": "polite"
};
const _hoisted_4 = {
  class: "fwdvf-actionbar"
};
const _hoisted_5 = {
  key: 0,
  class: "fwdvf-error fwdvf-actionbar-problem",
  role: "alert"
};
const _hoisted_6 = ["title"];
const _hoisted_7 = {
  class: "fwdvf-actionbar-buttons"
};
const _hoisted_8 = {
  class: "fwdvf-check"
};
const _hoisted_9 = ["disabled"];
function DeleteTabvue_type_template_id_38b8677d_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SitePicker = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SitePicker");
  const _component_DateRangeSelect = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("DateRangeSelect");
  const _component_SegmentInput = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentInput");
  const _component_Field = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Field");
  const _component_NoMatches = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NoMatches");
  const _component_PreviewResult = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PreviewResult");
  const _component_Progressbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Progressbar");
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_SaveButton = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SaveButton");
  const _component_ContentBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ContentBlock");
  const _component_ConfirmDeleteDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ConfirmDeleteDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DeleteTabvue_type_template_id_38b8677d_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ContentBlock, {
    "content-title": _ctx.translate('FeinwerkDeleteVisitsFilter_DeleteTitle')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SitePicker, {
      modelValue: _ctx.sites,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.sites = $event),
      "site-names": _ctx.siteNames
    }, null, 8, ["modelValue", "site-names"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_DateRangeSelect, {
      modelValue: _ctx.dates,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.dates = $event)
    }, null, 8, ["modelValue"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentInput, {
      modelValue: _ctx.segment,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.segment = $event),
      "id-site": _ctx.segmentSiteId,
      "all-sites": _ctx.sites.mode === 'all'
    }, null, 8, ["modelValue", "id-site", "all-sites"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", DeleteTabvue_type_template_id_38b8677d_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Advanced')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Field, {
      modelValue: _ctx.batchSize,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.batchSize = $event),
      uicontrol: "text",
      name: "fwdvf-batch-size",
      title: _ctx.translate('FeinwerkDeleteVisitsFilter_BatchSize'),
      "inline-help": _ctx.batchSizeHelp
    }, null, 8, ["modelValue", "title", "inline-help"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DeleteTabvue_type_template_id_38b8677d_hoisted_3, [_ctx.currentPreview && !_ctx.hasMatches ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_NoMatches, {
      key: 0,
      preview: _ctx.currentPreview,
      "date-from": _ctx.dates.from,
      "date-to": _ctx.dates.to,
      segment: _ctx.segment.trim(),
      checking: _ctx.previewing,
      onCheckWith: _cache[4] || (_cache[4] = $event => _ctx.checkWith($event)),
      onCountExactly: _cache[5] || (_cache[5] = $event => _ctx.checkMatches(false))
    }, null, 8, ["preview", "date-from", "date-to", "segment", "checking"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.currentPreview && _ctx.hasMatches ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PreviewResult, {
      key: 0,
      preview: _ctx.currentPreview,
      "date-from": _ctx.dates.from,
      "date-to": _ctx.dates.to,
      segment: _ctx.segment.trim(),
      "reports-by-cron-only": _ctx.reportsByCronOnly
    }, null, 8, ["preview", "date-from", "date-to", "segment", "reports-by-cron-only"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_4, [_ctx.problem ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.problem), 1)) : _ctx.counting ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Progressbar, {
      key: 1,
      class: "fwdvf-actionbar-progress",
      progress: _ctx.counting.percent,
      label: _ctx.countingText
    }, null, 8, ["progress", "label"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
      key: 2,
      class: "fwdvf-actionbar-summary",
      title: _ctx.actionSummary
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.actionSummary), 9, _hoisted_6)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_7, [_ctx.counting ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[6] || (_cache[6] = $event => _ctx.stopChecking())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CancelJob')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.refused && !_ctx.previewing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 1,
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[7] || (_cache[7] = $event => _ctx.checkMatches(false))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CountExactly')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      ref: "check",
      type: "button",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.hasMatches ? 'btn btn-outline' : 'btn fwci-primary'),
      disabled: _ctx.previewing,
      onClick: _cache[8] || (_cache[8] = $event => _ctx.checkMatches())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CheckMatches')), 11, _hoisted_9), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
      loading: _ctx.previewing && !_ctx.counting && !(_ctx.confirming && _ctx.hasMatches)
    }, null, 8, ["loading"])]), _ctx.hasMatches ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SaveButton, {
      key: 2,
      class: "fwdvf-delete-button",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_DeleteMatches', _ctx.formatCount(_ctx.currentPreview ? _ctx.currentPreview.total : 0)),
      saving: _ctx.creating || _ctx.confirming,
      disabled: _ctx.previewing,
      onConfirm: _cache[9] || (_cache[9] = $event => _ctx.askForConfirmation())
    }, null, 8, ["value", "saving", "disabled"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]),
    _: 1
  }, 8, ["content-title"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ConfirmDeleteDialog, {
    modelValue: _ctx.confirmOpen,
    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => _ctx.confirmOpen = $event),
    total: _ctx.currentPreview ? _ctx.currentPreview.total : 0,
    "visits-total": _ctx.currentPreview ? _ctx.currentPreview.visits_total : 0,
    warnings: _ctx.confirmWarnings,
    threshold: _ctx.confirmThreshold,
    "sites-text": _ctx.selectedSitesText,
    "date-range-text": _ctx.dateRangeText(_ctx.dates.from, _ctx.dates.to),
    segment: _ctx.segment.trim(),
    onConfirm: _cache[11] || (_cache[11] = $event => _ctx.startDeletion())
  }, null, 8, ["modelValue", "total", "visits-total", "warnings", "threshold", "sites-text", "date-range-text", "segment"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DeleteTab.vue?vue&type=template&id=38b8677d

// EXTERNAL MODULE: external "CorePluginsAdmin"
var external_CorePluginsAdmin_ = __webpack_require__("a5a2");

// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/errors.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
// Fixed English texts with which Matomo's AjaxHelper rejects a request that never got an API
// answer (network error, gateway timeout, rate limit). They are not worth showing to the user.
const TRANSPORT_ERROR_MESSAGES = ['Something went wrong', 'Request was possibly aborted', 'Rate Limit was exceed'];
function isTransportErrorMessage(message) {
  return TRANSPORT_ERROR_MESSAGES.indexOf(message) !== -1;
}
/** Whether the API answered with this error; else the request got no answer (see sendRequest). */
function isApiAnswer(error) {
  return error instanceof Error && error.message !== '' && !isTransportErrorMessage(error.message);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/requests.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
// Over HTTP, Matomo cuts a plain list to [General] API_datatable_default_limit (100 by default)
// when the request has no filter_limit; -1 returns all of it.
const ALL_ROWS = -1;
function jobsParams(offset, limit, status, source) {
  return {
    offset,
    limit,
    status,
    source,
    filter_limit: ALL_ROWS
  };
}
function storedSegmentsParams(idSite) {
  return {
    idSite,
    filter_limit: ALL_ROWS
  };
}
/**
 * A request that lost its connection is given up after this pause: when the user leaves the page,
 * the browser ends its requests the same way, and the page is gone before an error could flash up.
 */
const LOST_AFTER_MS = 1000;
/**
 * An API request whose parameters are all in the body: the length of a segment is not limited by
 * the URL then. Rejects with the API's message; a request without an API answer rejects with
 * something that is no Error. That includes a lost connection (status 0), on which send() itself,
 * and with it AjaxHelper.post(), would stay silent for good.
 */
function sendRequest(helper, method, postParams, lostAfterMs = LOST_AFTER_MS) {
  helper.setFormat('json');
  helper.addParams({
    module: 'API',
    format: 'json',
    method
  }, 'get');
  helper.addParams(postParams, 'post');
  // the page shows errors itself
  helper.useCallbackInCaseOfError();
  helper.setErrorCallback(null);
  // a hash change (tab switch, visitor profile) must not cancel it: Matomo never settles those
  // eslint-disable-next-line no-param-reassign
  helper.abortable = false;
  const sent = helper.send();
  const lost = new Promise((resolve, reject) => {
    if (helper.requestHandle) {
      helper.requestHandle.fail(xhr => {
        if (xhr.status === 0) {
          setTimeout(() => reject(xhr), lostAfterMs);
        }
      });
    }
  });
  return Promise.race([sent, lost]).then(answer => {
    const {
      result,
      message
    } = answer || {};
    if (result === 'error') {
      throw new Error(message || '');
    }
    return answer;
  });
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/api.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



// abortable: false – a hash change (tab switch, visitor profile) must not cancel a request: Matomo
// never settles aborted requests. createErrorNotification: false – the page shows errors itself.
const OPTIONS = {
  abortable: false,
  createErrorNotification: false
};
function call(method, postParams = {}) {
  return sendRequest(new external_CoreHome_["AjaxHelper"](), `FeinwerkDeleteVisitsFilter.${method}`, postParams);
}
// Matomo's API HTML-escapes exception messages; callers escape again where needed (Vue
// interpolation, NotificationsStore), so decode here to avoid double escaping. AjaxHelper's fixed
// English transport failure texts are replaced by a translated one.
function errorMessage(error) {
  return isApiAnswer(error) ? external_CoreHome_["Matomo"].helper.htmlDecode(error.message) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RequestFailed');
}
// Without an answer nobody knows whether the server still made the job.
function startErrorMessage(error) {
  return isApiAnswer(error) ? errorMessage(error) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_StartWithoutAnswer');
}
function previewStep(idSites, segment, dateFrom, dateTo, fast, next) {
  return call('previewDeletionInSteps', {
    idSites,
    segment,
    dateFrom,
    dateTo,
    sampleSize: 20,
    fast: fast ? 1 : 0,
    next
  });
}
function createJob(idSites, segment, dateFrom, dateTo, batchSize, startedUpTo, countedVisits) {
  return call('createJob', {
    idSites,
    segment,
    dateFrom,
    dateTo,
    batchSize,
    source: 'ui',
    startedUpTo,
    countedVisits
  });
}
function processJobs() {
  return call('processJobs');
}
function getJob(idJob) {
  return call('getJob', {
    idJob
  });
}
function getJobs(offset, limit, status, source) {
  return call('getJobs', jobsParams(offset, limit, status, source));
}
function cancelJob(idJob) {
  return call('cancelJob', {
    idJob
  });
}
function retryJob(idJob) {
  return call('retryJob', {
    idJob
  });
}
function recalculateReports(idJob, step) {
  return call('recalculateReports', {
    idJob,
    step
  });
}
function storedSegments(idSite) {
  return external_CoreHome_["AjaxHelper"].post({
    method: 'SegmentEditor.getAll'
  }, storedSegmentsParams(idSite), OPTIONS);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/dateRange.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
const DATE_PRESETS = ['today', 'yesterday', 'last7', 'last30', 'lastMonth', 'thisYear', 'lastYear', 'all', 'custom'];
/** Matches the server's earliest allowed day (Input/DateRange). */
const EARLIEST_DAY = '1992-01-01';
function pad(value) {
  return value < 10 ? `0${value}` : `${value}`;
}
function toIsoDay(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function shift(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
/**
 * Concrete calendar days for a preset, based on the browser's "today".
 * Returns null for 'custom' – the caller keeps its own range.
 */
function rangeForPreset(preset, today) {
  const year = today.getFullYear();
  switch (preset) {
    case 'today':
      return {
        from: toIsoDay(today),
        to: toIsoDay(today)
      };
    case 'yesterday':
      {
        const day = toIsoDay(shift(today, -1));
        return {
          from: day,
          to: day
        };
      }
    case 'last7':
      return {
        from: toIsoDay(shift(today, -6)),
        to: toIsoDay(today)
      };
    case 'last30':
      return {
        from: toIsoDay(shift(today, -29)),
        to: toIsoDay(today)
      };
    case 'lastMonth':
      return {
        from: toIsoDay(new Date(year, today.getMonth() - 1, 1)),
        to: toIsoDay(new Date(year, today.getMonth(), 0))
      };
    case 'thisYear':
      return {
        from: `${year}-01-01`,
        to: toIsoDay(today)
      };
    case 'lastYear':
      return {
        from: `${year - 1}-01-01`,
        to: `${year - 1}-12-31`
      };
    case 'all':
      return {
        from: EARLIEST_DAY,
        to: toIsoDay(today)
      };
    default:
      return null;
  }
}
function isValidDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
/** First problem of a range as a translation key (+ value for the placeholder), or null. */
function rangeProblem(range) {
  const invalid = [range.from, range.to].filter(day => !isValidDay(day));
  if (invalid.length > 0) {
    return {
      key: 'FeinwerkDeleteVisitsFilter_ErrorInvalidDate',
      value: invalid[0]
    };
  }
  if (range.from > range.to) {
    return {
      key: 'FeinwerkDeleteVisitsFilter_ErrorDateOrder',
      value: ''
    };
  }
  return null;
}
const RANGE_FROM_MARK = '\u0001';
const RANGE_TO_MARK = '\u0002';
/**
 * Splits a date range translated with the two marks instead of the dates ("\u0001 to \u0002", "du
 * \u0001 au \u0002") into its pieces, so each date can stay on one line: a table cell would
 * otherwise break inside a date at its hyphen. Without the marks (an unexpected translation) the
 * whole text stays one piece.
 */
function rangeParts(marked, from, to) {
  if (from === to) {
    return [{
      text: from,
      date: true
    }];
  }
  const parts = [];
  let rest = marked;
  while (rest !== '') {
    const fromAt = rest.indexOf(RANGE_FROM_MARK);
    const toAt = rest.indexOf(RANGE_TO_MARK);
    const at = [fromAt, toAt].filter(i => i !== -1).sort((a, b) => a - b)[0];
    if (at === undefined) {
      parts.push({
        text: rest,
        date: false
      });
      break;
    }
    if (at > 0) {
      parts.push({
        text: rest.slice(0, at),
        date: false
      });
    }
    parts.push({
      text: at === fromAt ? from : to,
      date: true
    });
    rest = rest.slice(at + 1);
  }
  return parts;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/datetime.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
const datetime_pad = n => n < 10 ? `0${n}` : `${n}`;
/** Milliseconds of a "Y-m-d H:i:s" UTC value from the database, NaN when it cannot be read. */
function parseUtc(datetime) {
  return Date.parse(`${datetime.trim().replace(' ', 'T')}Z`);
}
/**
 * "2026-11-11 22:57" in the browser's time zone: the date form of the page's date ranges,
 * without seconds, so the column stays narrow.
 */
function formatLocalDateTime(ms) {
  const d = new Date(ms);
  const date = `${d.getFullYear()}-${datetime_pad(d.getMonth() + 1)}-${datetime_pad(d.getDate())}`;
  return `${date} ${datetime_pad(d.getHours())}:${datetime_pad(d.getMinutes())}`;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/months.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** The month after a month (YYYY-MM). */
function months_next(month) {
  const [year, number] = month.split('-').map(Number);
  return number === 12 ? `${year + 1}-01` : `${year}-${String(number + 1).padStart(2, '0')}`;
}
/** Consecutive months (YYYY-MM, ascending) as pairs of the first and the last one. */
function monthRuns(months) {
  const runs = [];
  months.forEach(month => {
    const last = runs[runs.length - 1];
    if (last && months_next(last[1]) === month) {
      last[1] = month;
    } else {
      runs.push([month, month]);
    }
  });
  return runs;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/progress.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
function progress_percent(deleted, estimated) {
  if (!estimated || estimated <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(100, Math.round(deleted / estimated * 100)));
}
/** Deleted visits per second between the oldest and the newest sample. */
function rate(samples) {
  if (samples.length < 2) {
    return null;
  }
  const first = samples[0];
  const last = samples[samples.length - 1];
  const seconds = (last.at - first.at) / 1000;
  if (seconds <= 0 || last.deleted <= first.deleted) {
    return null;
  }
  return (last.deleted - first.deleted) / seconds;
}
/** Decimals of the rate as it is shown: one below 10 visits a second, else whole visits. */
function rateDigits(perSecond) {
  return perSecond < 10 ? 1 : 0;
}
function etaSeconds(deleted, estimated, visitsPerSecond) {
  if (!estimated || !visitsPerSecond) {
    return null;
  }
  return Math.max(0, Math.round((estimated - deleted) / visitsPerSecond));
}
function addSample(samples, sample, keep = 10) {
  return [...samples, sample].slice(-keep);
}
function formatDuration(seconds) {
  if (seconds < 60) {
    return `${seconds} s`;
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes} min`;
  }
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/share.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** Never 0 for a match and never 100 while a visit does not match. */
function shareOf(count, all) {
  if (count <= 0 || all <= 0) {
    return {
      percent: 0,
      below: false
    };
  }
  if (count >= all) {
    return {
      percent: 100,
      below: false
    };
  }
  const percent = Math.round(100 * count / all);
  return percent < 1 ? {
    percent: 1,
    below: true
  } : {
    percent: Math.min(99, percent),
    below: false
  };
}
/** Websites on which the segment matches at least half of all visits: it may be too wide. */
function wideSites(sites) {
  return sites.filter(site => site.count > 0 && site.count * 2 >= site.visits_total);
}
/** Whether the segment matches every visit of these websites. */
function coversAll(sites) {
  return sites.length > 0 && sites.every(site => site.count >= site.visits_total);
}
/** An example of a stored address after Matomo cut off this many bytes, and what it stands for. */
function maskedAddress(bytes) {
  const kept = [198, 51, 100, 7].map((part, index) => index < 4 - bytes ? part : 0);
  return {
    example: kept.join('.'),
    addresses: 256 ** bytes
  };
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/shortenedIps.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
const IP_CONDITION = /^\s*visitIp\s*(==|!=|>=|<=|>|<)\s*(\d{1,3}(?:\.\d{1,3}){3})\s*$/;
/** A condition on a whole IPv4 address; null for others, IPv6 is shortened by other rules. */
function readCondition(condition) {
  const match = IP_CONDITION.exec(condition);
  // Matomo reads no address with a part above 255 or with leading zeros.
  const readable = part => Number(part) < 256 && String(Number(part)) === part;
  return match && match[2].split('.').every(readable) ? {
    operator: match[1],
    address: match[2]
  } : null;
}
function shorten(address, bytes) {
  return address.split('.').map((part, index) => index < 4 - bytes ? part : '0').join('.');
}
function toNumber(address) {
  return address.split('.').reduce((sum, part) => sum * 256 + Number(part), 0);
}
function nextAddress(address) {
  const value = toNumber(address) + 1;
  return [16777216, 65536, 256, 1].map(unit => Math.floor(value / unit) % 256).join('.');
}
/**
 * The first address a condition asks for, which a shortened address has to reach. None for upper
 * bounds: they match the same shortened addresses as before.
 */
function firstAddress({
  operator,
  address
}) {
  if (operator === '>') {
    return address === '255.255.255.255' ? null : nextAddress(address);
  }
  return operator === '==' || operator === '>=' ? address : null;
}
/** Whether the definition names a whole IPv4 address. */
function namesIpv4(definition) {
  return definition.split(/[;,]/).some(condition => readCondition(condition) !== null);
}
function holds({
  operator,
  address
}, stored) {
  const difference = stored - toNumber(address);
  switch (operator) {
    case '==':
      return difference === 0;
    case '!=':
      return difference !== 0;
    case '>=':
      return difference >= 0;
    case '<=':
      return difference <= 0;
    case '>':
      return difference > 0;
    default:
      return difference < 0;
  }
}
/**
 * The first IPv4 address of the definition whose shortened form the definition itself matches, but
 * not every address this form stands for. Null when there is none.
 */
function matchedShortIp(definition, bytes) {
  const groups = definition.split(';').map(group => group.split(',').filter(condition => condition.trim() !== '').map(readCondition)).filter(group => group.length > 0);
  // a condition on something else may hold
  const matches = address => groups.every(group => group.some(read => read === null || holds(read, address)));
  const ipGroups = groups.map(group => group.filter(read => read !== null));
  const addresses = ipGroups.reduce((all, group) => all.concat(group), []).map(({
    address
  }) => address);
  // what matches can change only next to an address the definition names
  const edges = addresses.map(toNumber).reduce((all, value) => all.concat(value - 1, value, value + 1), []);
  return addresses.map(address => shorten(address, bytes)).find(short => {
    const first = toNumber(short);
    const last = first + 256 ** bytes - 1;
    const inside = edges.concat(last).filter(value => value >= first && value <= last);
    return matches(first) && ipGroups.some(group => {
      const asked = address => group.some(read => holds(read, address));
      return asked(first) && !inside.every(asked);
    });
  }) || null;
}
/**
 * The segment with its IPv4 addresses as Matomo stores them when it cuts off this many bytes; null
 * when that changes nothing. A range keeps its bounds and gets the one stored address it misses: a
 * lower bound could reach IPv6 addresses, which Matomo compares byte by byte with IPv4 ones.
 */
function shortenIps(definition, bytes) {
  const changed = [];
  const shortenCondition = condition => {
    const read = readCondition(condition);
    const first = read && firstAddress(read);
    const short = first && shorten(first, bytes);
    if (!read || !first || !short || short === first) {
      return [condition];
    }
    changed.push({
      from: first,
      to: short
    });
    const stored = `visitIp==${short}`;
    return read.operator === '==' ? [stored] : [stored, `visitIp${read.operator}${read.address}`];
  };
  const segment = definition.split(';').map(group => group.split(',').reduce((all, condition) => all.concat(shortenCondition(condition)), [])
  // an address that the list then names twice stands there once
  .filter((condition, index, all) => all.indexOf(condition) === index).join(',')).join(';');
  // a range that already got its stored address comes back as it is
  if (!changed.length || segment === definition) {
    return null;
  }
  const conditions = definition.split(/[;,]/).map(readCondition).filter(read => read !== null);
  // A shortened address stands for the excluded one, too, so the exclusion would have no effect.
  const excluded = conditions.some(({
    operator,
    address
  }) => {
    const short = shorten(address, bytes);
    return operator === '!=' && short !== address && changed.some(({
      to
    }) => to === short);
  });
  return Object.assign(Object.assign({
    segment: excluded ? '' : segment
  }, changed[0]), {}, {
    single: conditions.every(({
      operator,
      address
    }) => operator === '!=' || operator === '==' && shorten(address, bytes) === changed[0].to)
  });
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/sites.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
function allSiteIds(names) {
  return Object.keys(names).map(Number).sort((a, b) => a - b);
}
function selectedSiteIds(choice, allIds) {
  if (choice.mode === 'all') {
    return allIds.slice();
  }
  if (choice.mode === 'multiple') {
    return choice.multiple.slice();
  }
  return choice.single === null ? [] : [choice.single];
}
/** Value of the API parameter idSites. */
function siteParam(choice, allIds) {
  return choice.mode === 'all' ? 'all' : selectedSiteIds(choice, allIds).join(',');
}
function addSites(current, add) {
  const result = current.slice();
  add.forEach(id => {
    if (result.indexOf(id) === -1) {
      result.push(id);
    }
  });
  return result;
}
/** Websites whose name contains the pattern (case-insensitive), in id order. */
function matchingSiteIds(names, pattern) {
  const needle = pattern.trim().toLowerCase();
  if (needle === '') {
    return [];
  }
  return allSiteIds(names).filter(id => names[id].toLowerCase().indexOf(needle) !== -1);
}
function sites_coversAll(ids, allIds) {
  const sorted = ids.slice().sort((a, b) => a - b);
  return allIds.length > 1 && sorted.length === allIds.length && sorted.every((id, index) => id === allIds[index]);
}
/** Restores the website choice of a job (template from the history). */
function choiceFromIds(ids, allIds) {
  if (sites_coversAll(ids, allIds)) {
    return {
      mode: 'all',
      single: allIds[0],
      multiple: []
    };
  }
  if (ids.length === 1) {
    return {
      mode: 'single',
      single: ids[0],
      multiple: []
    };
  }
  return {
    mode: 'multiple',
    single: ids.length ? ids[0] : null,
    multiple: ids.slice()
  };
}
function summarizeSites(ids, names, allIds, max = 3) {
  return {
    names: ids.slice(0, max).map(id => {
      var _names$id;
      return (_names$id = names[id]) !== null && _names$id !== void 0 ? _names$id : `#${id}`;
    }),
    more: Math.max(0, ids.length - max),
    all: sites_coversAll(ids, allIds)
  };
}
/** The translation key of the hint after "Add all matching": singular for exactly one website. */
function addedHintKey(count) {
  return count === 1 ? 'FeinwerkDeleteVisitsFilter_WebsiteAdded' : 'FeinwerkDeleteVisitsFilter_WebsitesAdded';
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/labels.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */








const STATUS_KEYS = {
  queued: 'FeinwerkDeleteVisitsFilter_StatusQueued',
  running: 'FeinwerkDeleteVisitsFilter_StatusRunning',
  held: 'FeinwerkDeleteVisitsFilter_StatusHeld',
  done: 'FeinwerkDeleteVisitsFilter_StatusDone',
  cancelled: 'FeinwerkDeleteVisitsFilter_StatusCancelled',
  failed: 'FeinwerkDeleteVisitsFilter_StatusFailed'
};
const SOURCE_KEYS = {
  ui: 'FeinwerkDeleteVisitsFilter_SourceUi',
  api: 'FeinwerkDeleteVisitsFilter_SourceApi',
  console: 'FeinwerkDeleteVisitsFilter_SourceConsole',
  rule: 'FeinwerkDeleteVisitsFilter_SourceRule',
  visitorlog: 'FeinwerkDeleteVisitsFilter_SourceVisitorLog'
};
function statusLabel(status) {
  return STATUS_KEYS[status] ? Object(external_CoreHome_["translate"])(STATUS_KEYS[status]) : status;
}
function sourceLabel(source) {
  return SOURCE_KEYS[source] ? Object(external_CoreHome_["translate"])(SOURCE_KEYS[source]) : source;
}
function formatCount(value) {
  return external_CoreHome_["NumberFormatter"].formatNumber(value, 0);
}
function formatPercent(percent) {
  return external_CoreHome_["NumberFormatter"].formatPercent(percent, 0);
}
/** How far a check is, and what it found so far. */
function countingText(percent, found) {
  return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_CountingProgress', formatPercent(percent), formatCount(found));
}
function sharePercent(count, all) {
  const {
    percent,
    below
  } = shareOf(count, all);
  const text = formatPercent(percent);
  return below ? `< ${text}` : text;
}
/** "400 of 12,300 (3%)" */
function shareText(count, all) {
  return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ShareOf', formatCount(count), formatCount(all), sharePercent(count, all));
}
/** "400 matching visits (3% of all visits)" */
function matchesText(count, all) {
  return count > 0 ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_PreviewTotalShare', formatCount(count), sharePercent(count, all)) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_PreviewTotal', formatCount(count));
}
/** When the reports show a deletion: at the next opening, or after the next archiving run. */
function reportsText(byCronOnly) {
  return byCronOnly ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ReportsAfterArchiving') : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ReportsWhenOpened');
}
function formatRate(perSecond) {
  return external_CoreHome_["NumberFormatter"].formatNumber(perSecond, rateDigits(perSecond));
}
function sitesText(ids, names, allIds) {
  const summary = summarizeSites(ids, names, allIds);
  if (summary.all) {
    return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SiteModeAll');
  }
  const text = summary.names.join(', ');
  return summary.more > 0 ? `${text} ${Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MoreWebsites', summary.more)}` : text;
}
/** The note that a segment may be too wide, with the websites it covers to at least a half. */
function wideText(sites) {
  const wide = wideSites(sites);
  if (!wide.length) {
    return '';
  }
  const names = {};
  wide.forEach(site => {
    names[site.idsite] = site.name;
  });
  const text = sitesText(wide.map(site => site.idsite), names, []);
  return coversAll(wide) ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_WideSegmentAll', text) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_WideSegment', text);
}
/**
 * What a shortened IP address in the segment stands for; '' when Matomo keeps them whole, or when
 * the segment matches no visits of other addresses through it.
 */
function maskedIpText(maskBytes, segment) {
  if (!maskBytes) {
    return '';
  }
  if (maskBytes > 3) {
    return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpsAll');
  }
  const {
    example,
    addresses
  } = maskedAddress(maskBytes);
  const address = namesIpv4(segment) ? matchedShortIp(segment, maskBytes) : example;
  return address ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIps', address, formatCount(addresses)) : '';
}
function dateRangeText(from, to) {
  return from === to ? from : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_DateRangeValue', from, to);
}
/** Months as a list, consecutive ones as the first and the last one. */
function monthsText(months) {
  return monthRuns(months).map(([from, to]) => dateRangeText(from, to)).join(', ');
}
/** The date range in pieces, each date on one line (tables). */
function dateRangeParts(from, to) {
  return rangeParts(Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_DateRangeValue', RANGE_FROM_MARK, RANGE_TO_MARK), from, to);
}
/** "Y-m-d H:i:s" in UTC → local date and time of the browser ("2026-11-11 22:57"). */
function formatUtc(datetime) {
  if (!datetime) {
    return '-';
  }
  const ms = parseUtc(datetime);
  return Number.isNaN(ms) ? datetime : formatLocalDateTime(ms);
}
/** The time of a quick count; '' when Matomo's own tables were counted, just now. */
function quickCountText(preview) {
  return preview.fast ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_PreviewQuickCount', formatUtc(preview.checked_at)) : '';
}
function messageText(message) {
  return Object(external_CoreHome_["translate"])(message.key, ...message.params.map(param => `${param}`));
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/countLoop.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** Pauses before a step without an answer is asked for again. */
const RETRY_AFTER_MS = [1000, 4000];
function pause(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}
/**
 * Asks for the steps of a count one after the other and returns the last answer; null when it is no
 * longer wanted. A step that got no answer (connection, web server) is asked for again: it changes
 * nothing on the server, and a count of many minutes would be lost with it. The first one is not:
 * then nothing is lost, and the user learns at once that something is wrong.
 */
async function countInSteps(ask, wanted, onProgress, wait = pause) {
  let next = '';
  let failures = 0;
  for (;;) {
    try {
      // one step needs the answer of the one before
      // eslint-disable-next-line no-await-in-loop
      const step = await ask(next);
      if (!wanted()) {
        return null;
      }
      if (step.done) {
        return step;
      }
      failures = 0;
      next = step.next;
      onProgress(step);
    } catch (e) {
      if (!wanted()) {
        return null;
      }
      if (next === '' || isApiAnswer(e) || failures >= RETRY_AFTER_MS.length) {
        throw e;
      }
      // eslint-disable-next-line no-await-in-loop
      await wait(RETRY_AFTER_MS[failures]);
      failures += 1;
      if (!wanted()) {
        return null;
      }
    }
  }
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/jobs.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

const ACTIVE_STATUSES = ['queued', 'running', 'held'];
/** Same limits as the server (Input/BatchSize). */
const BATCH_SIZE_MIN = 100;
const BATCH_SIZE_MAX = 10000;
function isActive(status) {
  return ACTIVE_STATUSES.indexOf(status) !== -1;
}
/** PHP encodes an empty associative array as [] – the UI always wants an object. */
function normalizeRows(rows) {
  if (!rows || Array.isArray(rows) || typeof rows !== 'object') {
    return {};
  }
  return rows;
}
/** Seconds between two "Y-m-d H:i:s" UTC timestamps (until now while the job runs). */
function durationSeconds(startedAt, finishedAt, nowMs) {
  if (!startedAt) {
    return null;
  }
  const start = parseUtc(startedAt);
  const end = finishedAt ? parseUtc(finishedAt) : nowMs;
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return null;
  }
  return Math.max(0, Math.round((end - start) / 1000));
}
/**
 * Pause before the next processJobs call: none while this page holds the runner lock, 5 s while
 * another process (console, hourly task, other tab) works on the queue.
 */
function nextPollDelayMs(busy) {
  return busy ? 5000 : 0;
}
/** Empty means "use the default". */
function isValidBatchSize(value) {
  const trimmed = value.trim();
  if (trimmed === '') {
    return true;
  }
  if (!/^\d+$/.test(trimmed)) {
    return false;
  }
  const size = parseInt(trimmed, 10);
  return size >= BATCH_SIZE_MIN && size <= BATCH_SIZE_MAX;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/scroll.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** A phone's width, as in the stylesheets. */
function isNarrow() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 600px)').matches;
}
/** Whether the user asked the system for less motion. */
function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
/**
 * Brings the matches into view after a check: what the notes above them say belongs before the
 * delete button, which is pinned to the bottom of the screen. They stay where they are when their
 * heading is in the upper half already.
 */
function scrollToMatches(root = document) {
  const block = root.querySelector('.fwdvf-preview');
  if (!block) {
    return false;
  }
  const {
    top
  } = block.getBoundingClientRect();
  if (top < 0 || top > window.innerHeight / 2) {
    block.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  }
  return true;
}
/**
 * Brings the running deletions into view after a start, where its progress and its result
 * appear (at once instead of smoothly for users who asked for less motion).
 */
function scrollToRunning(root = document) {
  const block = root.querySelector('.fwdvf-running');
  if (!block) {
    return false;
  }
  block.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start'
  });
  return true;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/previewGate.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * Identifies the inputs a preview was made for. Deleting is only offered while the current inputs
 * still have the key of the last preview.
 */
function previewInputKey(idSites, from, to, segment) {
  return JSON.stringify([idSites, from, to, segment.trim()]);
}
function isPreviewFresh(previewKey, currentKey) {
  return previewKey !== '' && previewKey === currentKey;
}
/**
 * Whether a deletion can be confirmed with this preview: made for the current inputs, with matches
 * and counted exactly. A quick count may miss visits that were changed since.
 */
function canConfirm(preview, previewKey, currentKey) {
  return !!preview && !preview.fast && preview.total > 0 && isPreviewFresh(previewKey, currentKey);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/segment.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * Matomo's segment editor and stored segments encode condition values twice; the API expects them
 * encoded once. Plain text input is returned unchanged.
 */
function decodeOnce(definition) {
  try {
    return decodeURIComponent(definition);
  } catch (e) {
    return definition;
  }
}
function storedSegmentOptions(segments) {
  const seen = {};
  const options = [];
  segments.forEach(segment => {
    const definition = decodeOnce(segment.definition);
    if (!seen[definition]) {
      seen[definition] = true;
      options.push({
        key: definition,
        value: `${segment.name} (${definition})`
      });
    }
  });
  return options.sort((a, b) => a.value.localeCompare(b.value));
}
// Longest operators first, so that '<=' is not read as '<'.
const CONDITION = /^(\w+)(==|!=|<=|>=|=@|!@|=\^|=\$|<|>)([\s\S]*)$/;
function conditions(definition) {
  return definition.split(/[;,]/);
}
/**
 * True when a condition of the API-encoded definition has no value. Matomo reads "x==" as
 * "is NULL, empty or 0", which the editor produces on its own for a fresh condition.
 */
function hasEmptyCondition(definition) {
  return conditions(definition).some(condition => {
    const match = CONDITION.exec(condition.trim());
    return match !== null && match[3] === '';
  });
}
/**
 * Inverse of decodeOnce for definitions: the segment editor expects condition values encoded twice.
 */
function toEditorEncoding(definition) {
  let result = '';
  let position = 0;
  conditions(definition).forEach((condition, index) => {
    if (index > 0) {
      result += definition[position - 1];
    }
    const match = CONDITION.exec(condition);
    result += match ? `${match[1]}${match[2]}${encodeURIComponent(match[3])}` : condition;
    position += condition.length + 1;
  });
  return result;
}
/**
 * A definition for a link into Matomo, in Matomo's own form (values encoded twice), so that its
 * reports match the same visits as this plugin. Escaped separators and definitions encoded as a
 * whole stay as they are.
 */
function forMatomo(definition) {
  // a separator at the very end belongs to the last value
  const plain = conditions(definition.replace(/[;,]$/, '')).every(condition => CONDITION.test(condition.trim()));
  return plain ? toEditorEncoding(definition) : definition;
}
/**
 * Matomo's segment editor draws a row per condition and asks the server for value suggestions
 * per row, so a long list (hundreds of IP addresses) would send hundreds of requests and stall
 * the page.
 */
const EDITOR_MAX_CONDITIONS = 20;
/** Whether the segment editor can show the API-encoded definition; longer ones open as text. */
function fitsTheEditor(definition) {
  const trimmed = definition.trim();
  return trimmed === '' || conditions(trimmed).length <= EDITOR_MAX_CONDITIONS;
}
/** Same limit as the server, which checks strlen() (UTF-8 bytes). */
const SEGMENT_MAX_LENGTH = 8192;
/** Length of the trimmed definition in UTF-8 bytes, as the server counts it. */
function segmentLength(definition) {
  const trimmed = definition.trim();
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(trimmed).length;
  }
  return unescape(encodeURIComponent(trimmed)).length;
}
function isSegmentTooLong(definition) {
  return segmentLength(definition) > SEGMENT_MAX_LENGTH;
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/jobsLoop.ts
function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



const ERROR_RETRY_MS = 10000;
/** The longest pause while errors repeat (an expired session, a server that is down). */
const ERROR_RETRY_MAX_MS = 60000;
/** Pause after the n-th error in a row: 10 s, 20 s, 40 s, then every 60 s. */
function errorRetryDelayMs(errorsInARow) {
  return Math.min(ERROR_RETRY_MS * 2 ** Math.max(0, errorsInARow - 1), ERROR_RETRY_MAX_MS);
}
/**
 * A running job whose deleted visits have not changed for this long counts as stalled: a request
 * died while it held the runner lock (a lost database connection, a killed PHP process), and the
 * lock only frees itself after its TTL (MatomoRunnerLock::TTL, 600 s). A normal step deletes one
 * batch in seconds.
 */
const STALL_MS = 120000;
/**
 * What changes while a running job works: deleted visits, steps, the website, and the heartbeat the
 * runner writes after every step of the first count and after every scanned window (a rare segment
 * scans many windows without deleting).
 */
function progressKey(job) {
  return [job.deleted_visits, job.batches, job.site_index, job.heartbeat_at].join('|');
}
/** When the job last moved, if that is longer ago than STALL_MS; null while it moves. Pure. */
function stalledSince(mark, now, stallMs = STALL_MS) {
  if (!mark || now - mark.at < stallMs) {
    return null;
  }
  return mark.at;
}
/**
 * Keeps the queue moving while the page is open: calls processJobs until no queued or running job
 * is listed and no started job is still watched (held jobs stay listed but do not keep it going),
 * pausing while another process works or after an error, and reports every job that finished.
 */
class jobsLoop_JobsLoop {
  constructor(deps) {
    _defineProperty(this, "state", Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])({
      active: [],
      busy: false,
      running: false,
      error: null,
      samples: {},
      progressAt: {},
      finishedCount: 0
    }));
    _defineProperty(this, "watched", []);
    _defineProperty(this, "errorsInARow", 0);
    _defineProperty(this, "reported", []);
    /** Cancelled here while a step may have been running: its visits are missing in the answer. */
    _defineProperty(this, "recount", []);
    _defineProperty(this, "deps", void 0);
    this.deps = deps;
  }
  /** Jobs known from the page load, e.g. after a reload during a deletion. */
  setActive(jobs) {
    this.state.active = jobs.filter(job => isActive(job.status));
    this.recordSamples();
  }
  /**
   * Report this job when it finishes, even if it never shows up as active
   * (small deletions, retries).
   */
  watch(idJob) {
    this.reported = this.reported.filter(id => id !== idJob);
    if (this.watched.indexOf(idJob) === -1) {
      this.watched.push(idJob);
    }
  }
  /**
   * Show a freshly started job at once instead of with the first processJobs response. Never
   * replaces a job that is already listed: the response data is newer.
   */
  show(job) {
    if (!isActive(job.status) || this.reported.indexOf(job.idjob) !== -1 || this.state.active.some(active => active.idjob === job.idjob)) {
      return;
    }
    this.state.active = this.state.active.concat([job]);
    this.recordSamples();
  }
  async run() {
    if (this.state.running) {
      return;
    }
    this.state.running = true;
    try {
      let more = true;
      while (more) {
        // Sequential on purpose: each call works on the queue for up to 15 s.
        // eslint-disable-next-line no-await-in-loop
        more = await this.tick();
      }
    } finally {
      this.state.running = false;
    }
  }
  /** Errors are passed to the caller, which shows them next to the button. */
  async cancel(idJob) {
    const job = await this.deps.cancelJob(idJob);
    if (this.state.running) {
      this.recount.push(idJob);
    }
    await this.update(this.state.active.filter(active => active.idjob !== idJob), [job]);
  }
  /**
   * One processJobs call plus the pause before the next one; false when the response lists no
   * queued or running job and nothing is watched.
   */
  async tick() {
    let delay;
    try {
      const result = await this.deps.processJobs();
      this.errorsInARow = 0;
      this.state.error = null;
      this.state.busy = result.busy;
      await this.update(result.jobs);
      await this.countAgain();
      const working = result.jobs.some(job => job.status === 'queued' || job.status === 'running');
      // A held job waits for a decision; only watched jobs not yet listed keep the loop going.
      const held = this.state.active.filter(job => job.status === 'held').map(job => job.idjob);
      const watching = this.watched.some(id => held.indexOf(id) === -1);
      if (!working && !watching) {
        return false;
      }
      delay = nextPollDelayMs(result.busy);
    } catch (e) {
      this.errorsInARow += 1;
      this.state.error = this.deps.describeError(e);
      delay = errorRetryDelayMs(this.errorsInARow);
    }
    if (delay > 0) {
      await this.deps.wait(delay);
    }
    return true;
  }
  async update(jobs, known = []) {
    const active = jobs.filter(job => isActive(job.status) && this.reported.indexOf(job.idjob) === -1);
    const activeIds = active.map(job => job.idjob);
    const candidates = this.state.active.map(job => job.idjob).concat(this.watched);
    const gone = candidates.filter((id, index) => candidates.indexOf(id) === index && activeIds.indexOf(id) === -1 && this.reported.indexOf(id) === -1);
    this.state.active = active;
    this.watched = this.watched.filter(id => activeIds.indexOf(id) !== -1);
    this.recordSamples();
    if (gone.length === 0) {
      return;
    }
    // Marked before awaiting so that overlapping calls (cancel and tick) report a job only once.
    this.reported = this.reported.concat(gone);
    const finalJobs = await Promise.all(gone.map(id => {
      const knownJob = known.find(candidate => candidate.idjob === id);
      return knownJob ? Promise.resolve(knownJob) : this.deps.getJob(id).catch(() => null);
    }));
    let finishedAny = false;
    finalJobs.forEach((job, index) => {
      if (job && isActive(job.status)) {
        // Not finished: the response predates the job (or its start). Keep following it.
        this.reported = this.reported.filter(id => id !== gone[index]);
        if (this.watched.indexOf(gone[index]) === -1) {
          this.watched.push(gone[index]);
        }
      } else if (job) {
        this.deps.finished(job);
        finishedAny = true;
      }
    });
    if (finishedAny) {
      this.state.finishedCount += 1;
    }
  }
  async countAgain() {
    const ids = this.recount;
    this.recount = [];
    const jobs = await Promise.all(ids.map(id => this.deps.getJob(id).catch(() => null)));
    const ended = jobs.filter(job => job !== null && !isActive(job.status));
    if (ended.length > 0) {
      ended.forEach(job => this.deps.recounted(job));
      this.state.finishedCount += 1;
    }
  }
  recordSamples() {
    const samples = {};
    const progressAt = {};
    const now = this.deps.now();
    this.state.active.filter(job => job.status === 'running').forEach(job => {
      samples[job.idjob] = addSample(this.state.samples[job.idjob] || [], {
        at: now,
        deleted: job.deleted_visits
      });
      const mark = this.state.progressAt[job.idjob];
      const key = progressKey(job);
      progressAt[job.idjob] = mark && mark.key === key ? mark : {
        key,
        at: now
      };
    });
    this.state.samples = samples;
    this.state.progressAt = progressAt;
  }
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/results.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** The most recently finished deletions the page shows a result line for. */
const MAX_RESULTS = 3;
/** The list with this finished job first (replacing an older line of it), at most `max` lines. */
function withResult(list, job, max = MAX_RESULTS) {
  return [job].concat(list.filter(known => known.idjob !== job.idjob)).slice(0, max);
}
/** The list with a newer state of this job in its line; a line that was hidden stays hidden. */
function withNewerResult(list, job) {
  return list.map(known => known.idjob === job.idjob ? job : known);
}
function withoutResult(list, idJob) {
  return list.filter(known => known.idjob !== idJob);
}
/** Done is a success, failed an error; a stopped deletion is only information. */
function resultSeverity(job) {
  if (job.status === 'done') {
    return 'success';
  }
  return job.status === 'failed' ? 'danger' : 'info';
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/stores/Jobs.store.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




/**
 * Finished deletions stay where the user started them, as one line each with "Show in History"
 * and "Dismiss", until the user hides them or reloads the page.
 */
const JobResults = {
  state: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])({
    list: []
  }),
  add(job) {
    this.state.list = withResult(this.state.list, job);
  },
  renew(job) {
    this.state.list = withNewerResult(this.state.list, job);
  },
  dismiss(idJob) {
    this.state.list = withoutResult(this.state.list, idJob);
  }
};
/* harmony default export */ var Jobs_store = (new jobsLoop_JobsLoop({
  processJobs: processJobs,
  getJob: getJob,
  cancelJob: cancelJob,
  finished: job => JobResults.add(job),
  recounted: job => JobResults.renew(job),
  describeError: errorMessage,
  wait: ms => new Promise(resolve => {
    setTimeout(resolve, ms);
  }),
  now: () => Date.now()
}));
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/ConfirmDeleteDialog.vue?vue&type=template&id=17058f76

const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_1 = {
  class: "ui-confirm fwdvf-dialog fwdvf-confirm"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_2 = {
  id: "fwdvf-confirm-title",
  tabindex: "-1"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_3 = {
  class: "fwdvf-confirm-visits"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_4 = {
  class: "fwdvf-code fwdvf-confirm-segment"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_5 = {
  key: 1,
  class: "fwdvf-confirm-typing"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_6 = {
  class: "fwdvf-confirm-again",
  "aria-hidden": "true"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("br", null, null, -1);
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_8 = {
  for: "fwdvf-confirm-count"
};
const ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_9 = {
  key: 0,
  class: "fwdvf-error"
};
const _hoisted_10 = ["value"];
const _hoisted_11 = ["value"];
function ConfirmDeleteDialogvue_type_template_id_17058f76_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_MatomoDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("MatomoDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_MatomoDialog, {
    "model-value": _ctx.modelValue,
    options: _ctx.dialogOptions,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.$emit('update:modelValue', $event)),
    onValidation: _cache[2] || (_cache[2] = $event => _ctx.confirm())
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmVisits', _ctx.shareText(_ctx.total, _ctx.visitsTotal))), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmWebsites', _ctx.sitesText)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmDateRange', _ctx.dateRangeText)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmSegmentLabel')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.segment), 1)])]), _ctx.warnings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: 0,
      severity: "warning"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.warnings, text => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
          key: text,
          class: "fwdvf-warning"
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(text), 1);
      }), 128))]),
      _: 1
    })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmIrreversible')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmStartedBefore')), 1), _ctx.needsTyping ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmVisits', _ctx.shareText(_ctx.total, _ctx.visitsTotal))) + " ", 1), ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dateRangeText), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmTypeCount', _ctx.formattedTotal)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwdvf-confirm-count",
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.typed = $event),
      type: "text",
      inputmode: "numeric",
      class: "browser-default",
      autocomplete: "off"
    }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.typed]]), _ctx.mismatch ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", ConfirmDeleteDialogvue_type_template_id_17058f76_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmTypeMismatch')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "validation",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_DeleteNow')
    }, null, 8, _hoisted_10), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "no",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_Cancel')
    }, null, 8, _hoisted_11)])]),
    _: 1
  }, 8, ["model-value", "options"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/ConfirmDeleteDialog.vue?vue&type=template&id=17058f76

// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/confirm.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
function requiresTypedConfirmation(total, threshold) {
  return total >= threshold;
}
/**
 * Accepts the number as the page shows it in any language: digit groups of three or two (the
 * Indian grouping 12,34,567) separated by a dot, comma, space (also no-break and narrow no-break)
 * or typographic apostrophe.
 */
function typedCountMatches(input, total) {
  const digits = input.trim().replace(/(\d)[\s.',’](?=\d{2,3}(\D|$))/g, '$1');
  return /^\d+$/.test(digits) && parseInt(digits, 10) === total;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/ConfirmDeleteDialog.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */





/* harmony default export */ var ConfirmDeleteDialogvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    visitsTotal: {
      type: Number,
      required: true
    },
    /** what the segment may match beside the intended visits */
    warnings: {
      type: Array,
      required: true
    },
    threshold: {
      type: Number,
      required: true
    },
    sitesText: {
      type: String,
      required: true
    },
    dateRangeText: {
      type: String,
      required: true
    },
    segment: {
      type: String,
      required: true
    }
  },
  emits: ['update:modelValue', 'confirm'],
  components: {
    Alert: external_CoreHome_["Alert"],
    MatomoDialog: external_CoreHome_["MatomoDialog"]
  },
  data() {
    return {
      typed: '',
      mismatch: false,
      narrow: false
    };
  },
  computed: {
    needsTyping() {
      return requiresTypedConfirmation(this.total, this.threshold);
    },
    // Read when the dialog opens: focus the typed-count input, else the cancel link, the last one
    // in the footer. On a phone the input would scroll the facts out of
    // view, so the dialog starts at its title.
    dialogOptions() {
      if (!this.needsTyping) {
        return {
          focusSelector: '.modal.open .modal-footer a:last-child'
        };
      }
      return {
        focusSelector: this.narrow ? '#fwdvf-confirm-title' : '#fwdvf-confirm-count'
      };
    },
    formattedTotal() {
      return formatCount(this.total);
    }
  },
  watch: {
    modelValue(open) {
      if (open) {
        this.typed = '';
        this.mismatch = false;
        this.narrow = isNarrow();
      }
    }
  },
  methods: {
    shareText: shareText,
    // role="validation" does not close the dialog by itself:
    // it stays open until the number matches.
    confirm() {
      if (!this.modelValue) {
        return;
      }
      if (this.needsTyping && !typedCountMatches(this.typed, this.total)) {
        this.mismatch = true;
        return;
      }
      this.$emit('update:modelValue', false);
      this.$emit('confirm');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/ConfirmDeleteDialog.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/ConfirmDeleteDialog.vue



ConfirmDeleteDialogvue_type_script_lang_ts.render = ConfirmDeleteDialogvue_type_template_id_17058f76_render

/* harmony default export */ var ConfirmDeleteDialog = (ConfirmDeleteDialogvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DateRangeSelect.vue?vue&type=template&id=9bb7a584

const DateRangeSelectvue_type_template_id_9bb7a584_hoisted_1 = {
  class: "fwdvf-section fwdvf-daterange"
};
const DateRangeSelectvue_type_template_id_9bb7a584_hoisted_2 = {
  key: 0,
  class: "fwdvf-daterange-picker"
};
const DateRangeSelectvue_type_template_id_9bb7a584_hoisted_3 = {
  class: "fwdvf-muted fwdvf-daterange-value"
};
function DateRangeSelectvue_type_template_id_9bb7a584_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Field = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Field");
  const _component_DateRangePicker = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("DateRangePicker");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DateRangeSelectvue_type_template_id_9bb7a584_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SectionDateRange')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Field, {
    uicontrol: "select",
    name: "fwdvf-date-preset",
    "ui-control-attributes": _ctx.presetAttributes,
    "model-value": _ctx.modelValue.preset,
    options: _ctx.presetOptions,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.selectPreset($event))
  }, null, 8, ["ui-control-attributes", "model-value", "options"]), _ctx.modelValue.preset === 'custom' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DateRangeSelectvue_type_template_id_9bb7a584_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_DateRangePicker, {
    "start-date": _ctx.modelValue.from,
    "end-date": _ctx.modelValue.to,
    onRangeChange: _cache[1] || (_cache[1] = $event => _ctx.changeRange($event))
  }, null, 8, ["start-date", "end-date"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", DateRangeSelectvue_type_template_id_9bb7a584_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DateRangeValue', _ctx.modelValue.from, _ctx.modelValue.to)) + " · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DateRangeTimezoneHint')), 1)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DateRangeSelect.vue?vue&type=template&id=9bb7a584

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DateRangeSelect.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




const PRESET_KEYS = {
  today: 'FeinwerkDeleteVisitsFilter_PresetToday',
  yesterday: 'FeinwerkDeleteVisitsFilter_PresetYesterday',
  last7: 'FeinwerkDeleteVisitsFilter_PresetLast7',
  last30: 'FeinwerkDeleteVisitsFilter_PresetLast30',
  lastMonth: 'FeinwerkDeleteVisitsFilter_PresetLastMonth',
  thisYear: 'FeinwerkDeleteVisitsFilter_PresetThisYear',
  lastYear: 'FeinwerkDeleteVisitsFilter_PresetLastYear',
  all: 'FeinwerkDeleteVisitsFilter_PresetAll',
  custom: 'FeinwerkDeleteVisitsFilter_PresetCustom'
};
/* harmony default export */ var DateRangeSelectvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    modelValue: {
      type: Object,
      required: true
    }
  },
  emits: ['update:modelValue'],
  components: {
    DateRangePicker: external_CoreHome_["DateRangePicker"],
    Field: external_CorePluginsAdmin_["Field"]
  },
  computed: {
    // The preset select has no visible label of its own: the heading above names it.
    presetAttributes() {
      return {
        'aria-label': Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SectionDateRange')
      };
    },
    presetOptions() {
      return DATE_PRESETS.map(preset => ({
        key: preset,
        value: Object(external_CoreHome_["translate"])(PRESET_KEYS[preset])
      }));
    }
  },
  methods: {
    selectPreset(preset) {
      const range = rangeForPreset(preset, new Date());
      // 'custom' keeps the current days as the starting point for the calendar.
      this.$emit('update:modelValue', range ? Object.assign({
        preset
      }, range) : Object.assign(Object.assign({}, this.modelValue), {}, {
        preset
      }));
    },
    changeRange(range) {
      this.$emit('update:modelValue', {
        preset: 'custom',
        from: range.start || this.modelValue.from,
        to: range.end || this.modelValue.to
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DateRangeSelect.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DateRangeSelect.vue



DateRangeSelectvue_type_script_lang_ts.render = DateRangeSelectvue_type_template_id_9bb7a584_render

/* harmony default export */ var DateRangeSelect = (DateRangeSelectvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/NoMatches.vue?vue&type=template&id=515995a5

const NoMatchesvue_type_template_id_515995a5_hoisted_1 = {
  class: "fwdvf-preview fwdvf-nomatch"
};
const NoMatchesvue_type_template_id_515995a5_hoisted_2 = {
  key: 0
};
const NoMatchesvue_type_template_id_515995a5_hoisted_3 = {
  key: 1
};
const NoMatchesvue_type_template_id_515995a5_hoisted_4 = {
  key: 2
};
const NoMatchesvue_type_template_id_515995a5_hoisted_5 = ["disabled"];
const NoMatchesvue_type_template_id_515995a5_hoisted_6 = ["disabled"];
function NoMatchesvue_type_template_id_515995a5_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", NoMatchesvue_type_template_id_515995a5_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Alert, {
    severity: "info"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1)]), _ctx.preview.fast ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", NoMatchesvue_type_template_id_515995a5_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.quickCountText(_ctx.preview)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.rawDataText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", NoMatchesvue_type_template_id_515995a5_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.rawDataText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.ipText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", NoMatchesvue_type_template_id_515995a5_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.ipText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.shortened && _ctx.shortened.segment ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 3,
      type: "button",
      class: "btn btn-outline",
      disabled: _ctx.checking,
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('check-with', _ctx.shortened.segment))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.checkLabel), 9, NoMatchesvue_type_template_id_515995a5_hoisted_5)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.preview.fast ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 4,
      type: "button",
      class: "btn btn-outline",
      disabled: _ctx.checking,
      onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('count-exactly'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CountExactly')), 9, NoMatchesvue_type_template_id_515995a5_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  })]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/NoMatches.vue?vue&type=template&id=515995a5

// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/rawData.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** Whether reports up to this day can change: those of days before the first raw data stay. */
function reachesRawData(firstDay, to) {
  return firstDay === null || to >= firstDay;
}
/**
 * What Matomo's deletion of old raw data means for a date range (YYYY-MM-DD). `month`: the unique
 * visitors of its month can come out too low; `earlier`: reports of days before it stay as they
 * are.
 */
function rawDataEffects(limit, from, to) {
  return {
    month: limit !== null && reachesRawData(limit.first_day, to),
    earlier: limit !== null && from < limit.first_day
  };
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/NoMatches.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */






/** One answer when nothing matches: why, as far as the page knows, and the way out. */
/* harmony default export */ var NoMatchesvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    preview: {
      type: Object,
      required: true
    },
    dateFrom: {
      type: String,
      required: true
    },
    dateTo: {
      type: String,
      required: true
    },
    segment: {
      type: String,
      required: true
    },
    checking: {
      type: Boolean,
      required: true
    }
  },
  emits: ['check-with', 'count-exactly'],
  components: {
    Alert: external_CoreHome_["Alert"]
  },
  computed: {
    title() {
      return this.preview.visits_total > 0 ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_NoMatchAmong', formatCount(this.preview.visits_total)) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_NoVisitsInPeriod');
    },
    /** The visits of days before the first raw data are gone, their reports still show them. */
    rawDataText() {
      const limit = this.preview.raw_data_limit;
      if (!limit || !rawDataEffects(limit, this.dateFrom, this.dateTo).earlier) {
        return '';
      }
      return [Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RawDataDeleted', formatCount(limit.days)), Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RawDataEarlier', limit.first_day)].join(' ');
    },
    /** How many bytes Matomo cuts off, where that can be the reason; else 0. */
    maskBytes() {
      return this.preview.visits_total > 0 ? this.preview.ip_mask_bytes : 0;
    },
    shortened() {
      return this.maskBytes > 0 && this.maskBytes < 4 ? shortenIps(this.segment, this.maskBytes) : null;
    },
    ipText() {
      if (this.maskBytes > 3) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpsAll');
      }
      if (this.shortened) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpStored', this.shortened.from, this.shortened.to, formatCount(maskedAddress(this.maskBytes).addresses));
      }
      return this.maskBytes > 0 && !namesIpv4(this.segment) ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpsNoMatch', maskedAddress(this.maskBytes).example) : '';
    },
    checkLabel() {
      return this.shortened && this.shortened.single ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpCheck', this.shortened.to) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_MaskedIpsCheck');
    }
  },
  methods: {
    quickCountText: quickCountText
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/NoMatches.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/NoMatches.vue



NoMatchesvue_type_script_lang_ts.render = NoMatchesvue_type_template_id_515995a5_render

/* harmony default export */ var NoMatches = (NoMatchesvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/PreviewResult.vue?vue&type=template&id=bcbbf4e8

const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_1 = {
  class: "fwdvf-preview"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_2 = {
  class: "fwdvf-preview-head"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_3 = ["href"];
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_4 = {
  key: 0,
  class: "fwdvf-hint"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_5 = {
  key: 3,
  class: "entityTable dataTable fwdvf-table fwdvf-matches"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_6 = {
  class: "fwdvf-num"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, null, -1);
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_8 = {
  class: "fwdvf-muted"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_9 = {
  class: "fwdvf-num"
};
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_10 = ["href"];
const PreviewResultvue_type_template_id_bcbbf4e8_hoisted_11 = {
  class: "fwdvf-total"
};
const _hoisted_12 = {
  class: "fwdvf-num"
};
const _hoisted_13 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, null, -1);
const _hoisted_14 = {
  key: 4,
  class: "fwdvf-hint"
};
const _hoisted_15 = {
  class: "fwdvf-table-scroll"
};
const _hoisted_16 = {
  class: "entityTable dataTable fwdvf-table fwdvf-sample"
};
const _hoisted_17 = {
  key: 0
};
const _hoisted_18 = {
  class: "fwdvf-num"
};
const _hoisted_19 = {
  key: 1
};
const _hoisted_20 = {
  class: "fwdvf-nowrap"
};
const _hoisted_21 = {
  key: 0
};
const _hoisted_22 = ["title"];
const _hoisted_23 = {
  class: "fwdvf-num"
};
const _hoisted_24 = ["title"];
const _hoisted_25 = {
  key: 1,
  class: "fwdvf-profile"
};
const _hoisted_26 = ["onClick"];
function PreviewResultvue_type_template_id_bcbbf4e8_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.matchesText(_ctx.preview.total, _ctx.preview.visits_total)), 1), !_ctx.multipleSites ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.logUrl(_ctx.preview.sites[0].idsite),
    target: "_blank",
    rel: "noreferrer noopener"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ViewInVisitorLog')), 9, PreviewResultvue_type_template_id_bcbbf4e8_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.preview.fast ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.quickCountText(_ctx.preview)) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_PreviewExactLater')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.preview.action_level ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "info"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ActionLevelHint')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.warnings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 2,
    severity: "warning"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.warnings, text => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
        key: text,
        class: "fwdvf-warning"
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(text), 1);
    }), 128))]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.multipleSites ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_PreviewWebsite')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_PreviewVisits')), 1), PreviewResultvue_type_template_id_bcbbf4e8_hoisted_7])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.preview.sites, site => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: site.idsite
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(site.name) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_8, "(" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(site.idsite) + ")", 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shareText(site.count, site.visits_total)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [site.count > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      href: _ctx.logUrl(site.idsite),
      target: "_blank",
      rel: "noreferrer noopener"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ViewInVisitorLog')), 9, PreviewResultvue_type_template_id_bcbbf4e8_hoisted_10)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tfoot", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", PreviewResultvue_type_template_id_bcbbf4e8_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_PreviewSum')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shareText(_ctx.preview.total, _ctx.preview.visits_total)), 1), _hoisted_13])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.reportsNote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.reportsNote), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.preview.sample.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 5
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", _hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleTime')), 1), _ctx.multipleSites ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", _hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleWebsite')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleIp')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleDevice')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", _hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleActions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleEntry')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleReferrer')), 1), _ctx.profileEnabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", _hoisted_19)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.preview.sample, visit => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: `${visit.idsite}-${visit.idvisit}`
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.time), 1), _ctx.multipleSites ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", _hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.siteName(visit.idsite)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.ip), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      title: `${visit.browser} / ${visit.os}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.browser_name || visit.browser) + " / " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.os_name || visit.os), 9, _hoisted_22), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.actions), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwdvf-url",
      title: visit.entry_url
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.entry_url), 9, _hoisted_24), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(visit.referrer_name || '-'), 1), _ctx.profileEnabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", _hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: "",
      onClick: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.showProfile(visit), ["prevent"])
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SampleProfile')), 9, _hoisted_26)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
  }), 128))])])])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/PreviewResult.vue?vue&type=template&id=bcbbf4e8

// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/lib/visitorLog.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** Link to Matomo's visitor log for one website, date range and segment (relative to index.php). */
function visitorLogUrl(idSite, from, to, segment) {
  const context = `idSite=${idSite}&period=range&date=${from},${to}`;
  return `?module=CoreHome&action=index&${context}#?${context}` + `&category=General_Visitors&subcategory=Live_VisitorLog&segment=${encodeURIComponent(forMatomo(segment))}`;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/PreviewResult.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */





/** The matches of a segment, at least one (see NoMatches). */
/* harmony default export */ var PreviewResultvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    preview: {
      type: Object,
      required: true
    },
    dateFrom: {
      type: String,
      required: true
    },
    dateTo: {
      type: String,
      required: true
    },
    segment: {
      type: String,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    }
  },
  components: {
    Alert: external_CoreHome_["Alert"]
  },
  computed: {
    profileEnabled() {
      return !!external_CoreHome_["Matomo"].visitorProfileEnabled;
    },
    multipleSites() {
      return this.preview.sites.length > 1;
    },
    /** What to know before deleting, in one box. */
    warnings() {
      return [wideText(this.preview.sites), maskedIpText(this.preview.ip_mask_bytes, this.segment), this.rawDataText].filter(text => text !== '');
    },
    rawDataText() {
      const limit = this.preview.raw_data_limit;
      const {
        month,
        earlier
      } = rawDataEffects(limit, this.dateFrom, this.dateTo);
      if (!limit || !month && !earlier) {
        return '';
      }
      return [Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RawDataDeleted', formatCount(limit.days)), month ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RawDataMonth', limit.month) : '', earlier ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RawDataEarlier', limit.first_day) : ''].filter(text => text !== '').join(' ');
    },
    /** Not for days whose reports keep their numbers anyway. */
    reportsNote() {
      const limit = this.preview.raw_data_limit;
      if (limit && this.dateTo < limit.first_day) {
        return '';
      }
      return this.reportsByCronOnly ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_PreviewReportsAfterArchiving') : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_PreviewReportsWhenOpened');
    }
  },
  methods: {
    formatCount: formatCount,
    matchesText: matchesText,
    quickCountText: quickCountText,
    shareText: shareText,
    logUrl(idSite) {
      return visitorLogUrl(idSite, this.dateFrom, this.dateTo, this.segment);
    },
    siteName(idSite) {
      const site = this.preview.sites.find(candidate => candidate.idsite === idSite);
      return site ? site.name : `#${idSite}`;
    },
    showProfile(visit) {
      external_CoreHome_["Matomo"].helper.showVisitorProfilePopup(visit.visitor_id, visit.idsite);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/PreviewResult.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/PreviewResult.vue



PreviewResultvue_type_script_lang_ts.render = PreviewResultvue_type_template_id_bcbbf4e8_render

/* harmony default export */ var PreviewResult = (PreviewResultvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SegmentInput.vue?vue&type=template&id=2769cc76

const SegmentInputvue_type_template_id_2769cc76_hoisted_1 = {
  class: "fwdvf-section fwdvf-segment"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_2 = {
  class: "fwdvf-segment-header"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_3 = ["aria-label"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_4 = ["aria-pressed", "aria-disabled", "aria-describedby", "title"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_5 = ["aria-pressed"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_6 = ["id"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_7 = {
  key: 1,
  class: "fwdvf-stored-segment"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_8 = {
  key: 2,
  class: "fwdvf-segment-editor"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_9 = {
  key: 3,
  class: "fwdvf-segment-text-wrap"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_10 = ["aria-label", "aria-describedby", "aria-invalid", "value"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_11 = {
  class: "fwdvf-segment-text-footer"
};
const SegmentInputvue_type_template_id_2769cc76_hoisted_12 = ["id"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_13 = ["id"];
const SegmentInputvue_type_template_id_2769cc76_hoisted_14 = ["title"];
function SegmentInputvue_type_template_id_2769cc76_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Field = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Field");
  const _component_SegmentGenerator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentGenerator");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SectionSegment')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: "fwdvf-segment-mode",
    role: "group",
    "aria-label": _ctx.translate('FeinwerkDeleteVisitsFilter_SegmentModeLabel')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    "aria-pressed": !_ctx.asText ? 'true' : 'false',
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
      'fwdvf-active': !_ctx.asText
    }),
    "aria-disabled": _ctx.asText && !_ctx.fitsEditor ? 'true' : undefined,
    "aria-describedby": _ctx.asText && !_ctx.fitsEditor ? _ctx.editorHintId : undefined,
    title: _ctx.asText && !_ctx.fitsEditor ? _ctx.editorTooLong : undefined,
    onClick: _cache[0] || (_cache[0] = $event => _ctx.setMode(false))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SegmentModeEditor')), 11, SegmentInputvue_type_template_id_2769cc76_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    "aria-pressed": _ctx.asText ? 'true' : 'false',
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
      'fwdvf-active': _ctx.asText
    }),
    onClick: _cache[1] || (_cache[1] = $event => _ctx.setMode(true))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SegmentModeText')), 11, SegmentInputvue_type_template_id_2769cc76_hoisted_5)], 8, SegmentInputvue_type_template_id_2769cc76_hoisted_3)]), _ctx.asText && !_ctx.fitsEditor ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
    key: 0,
    id: _ctx.editorHintId,
    class: "fwdvf-muted fwdvf-segment-editor-hint"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.editorTooLong), 9, SegmentInputvue_type_template_id_2769cc76_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.storedOptions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Field, {
    uicontrol: "select",
    name: "fwdvf-stored-segment",
    title: _ctx.translate('FeinwerkDeleteVisitsFilter_StoredSegment'),
    "model-value": _ctx.stored,
    options: _ctx.options,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.chooseStored($event))
  }, null, 8, ["title", "model-value", "options"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.asText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentGenerator, {
    "model-value": _ctx.editorValue,
    idsite: _ctx.generatorSite,
    "add-initial-condition": true,
    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.fromEditor($event))
  }, null, 8, ["model-value", "idsite"])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
    ref: "text",
    class: "browser-default fwdvf-segment-text",
    rows: "10",
    spellcheck: "false",
    autocomplete: "off",
    "aria-label": _ctx.translate('FeinwerkDeleteVisitsFilter_SegmentFilter'),
    "aria-describedby": `${_ctx.helpId} ${_ctx.countId}`,
    "aria-invalid": _ctx.tooLong ? 'true' : 'false',
    value: _ctx.modelValue,
    onInput: _cache[4] || (_cache[4] = $event => _ctx.fromText($event))
  }, null, 40, SegmentInputvue_type_template_id_2769cc76_hoisted_10), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SegmentInputvue_type_template_id_2769cc76_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    id: _ctx.helpId,
    class: "fwdvf-segment-help"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SegmentFilterHelp')), 9, SegmentInputvue_type_template_id_2769cc76_hoisted_12), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    id: _ctx.countId,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwdvf-segment-count", {
      'fwdvf-over': _ctx.tooLong
    }])
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SegmentLength', _ctx.formatCount(_ctx.length), _ctx.formatCount(_ctx.maxLength))), 11, SegmentInputvue_type_template_id_2769cc76_hoisted_13)])])), !_ctx.asText && _ctx.definition ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 4,
    class: "fwdvf-code fwdvf-segment-definition",
    title: _ctx.definition
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.definition), 9, SegmentInputvue_type_template_id_2769cc76_hoisted_14)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SegmentInput.vue?vue&type=template&id=2769cc76

// EXTERNAL MODULE: external "SegmentEditor"
var external_SegmentEditor_ = __webpack_require__("f06f");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SegmentInput.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */







/** Gives every instance its own element ids. */
let instanceCount = 0;
/* harmony default export */ var SegmentInputvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** Segment in the API encoding (values encoded once). */
    modelValue: {
      type: String,
      required: true
    },
    idSite: {
      type: Number,
      default: null
    },
    allSites: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  components: {
    Field: external_CorePluginsAdmin_["Field"],
    SegmentGenerator: external_SegmentEditor_["SegmentGenerator"]
  },
  data() {
    instanceCount += 1;
    return {
      uid: instanceCount,
      asText: false,
      editorValue: toEditorEncoding(this.modelValue),
      stored: '',
      storedOptions: []
    };
  },
  computed: {
    // The definition under the editor; hidden while a condition has no value
    // (an untouched row reads "actions==").
    definition() {
      const value = this.modelValue.trim();
      return value !== '' && !hasEmptyCondition(value) ? value : '';
    },
    helpId() {
      return `fwdvf-segment-help-${this.uid}`;
    },
    countId() {
      return `fwdvf-segment-count-${this.uid}`;
    },
    editorHintId() {
      return `fwdvf-segment-editor-hint-${this.uid}`;
    },
    length() {
      return segmentLength(this.modelValue);
    },
    maxLength() {
      return SEGMENT_MAX_LENGTH;
    },
    tooLong() {
      return isSegmentTooLong(this.modelValue);
    },
    // Matomo's editor sends a request per condition: long lists stay in the text field.
    fitsEditor() {
      return fitsTheEditor(this.modelValue);
    },
    editorTooLong() {
      return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SegmentEditorTooLong', String(EDITOR_MAX_CONDITIONS));
    },
    generatorSite() {
      return this.allSites || this.idSite === null ? 'all' : this.idSite;
    },
    options() {
      return [{
        key: '',
        value: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_StoredSegmentNone')
      }, ...this.storedOptions];
    }
  },
  watch: {
    idSite: {
      immediate: true,
      handler(idSite) {
        this.loadStored(idSite);
      }
    },
    modelValue(value) {
      // Changed from outside (template from the history): show it in the editor as well, or as text
      // when it has more conditions than the editor handles.
      if (value !== decodeOnce(this.editorValue)) {
        if (!this.asText && !fitsTheEditor(value)) {
          this.asText = true;
        } else if (!this.asText) {
          this.editorValue = toEditorEncoding(value);
        }
      }
      if (value !== this.stored) {
        this.stored = '';
      }
      // Typed or set from outside: fit the text field once the new value is rendered.
      if (this.asText) {
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => this.fitHeight());
      }
    }
  },
  mounted() {
    window.addEventListener('resize', this.onResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.onResize);
  },
  methods: {
    formatCount: formatCount,
    async loadStored(idSite) {
      if (idSite === null) {
        this.storedOptions = [];
        return;
      }
      try {
        const options = storedSegmentOptions(await storedSegments(idSite));
        if (this.idSite === idSite) {
          this.storedOptions = options;
        }
      } catch (e) {
        // Saved segments are only a shortcut;
        // the editor and the text field still work without them.
        this.storedOptions = [];
      }
    },
    chooseStored(definition) {
      this.stored = definition;
      if (definition) {
        if (fitsTheEditor(definition)) {
          this.editorValue = toEditorEncoding(definition);
        } else {
          this.asText = true;
        }
        this.$emit('update:modelValue', definition);
      }
    },
    fromEditor(value) {
      this.editorValue = value;
      this.$emit('update:modelValue', decodeOnce(value));
    },
    fromText(event) {
      // The modelValue watcher fits the height.
      this.$emit('update:modelValue', event.target.value || '');
    },
    onResize() {
      if (this.asText) {
        this.fitHeight();
      }
    },
    /** Grows the text field with its content; CSS min-height and max-height clamp it. */
    fitHeight() {
      const el = this.$refs.text;
      if (!el) {
        return;
      }
      // The page gets shorter for a moment while the height is 'auto'; keep it from scrolling.
      const scroller = document.scrollingElement;
      const top = scroller ? scroller.scrollTop : 0;
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight + 2}px`;
      if (scroller) {
        scroller.scrollTop = top;
      }
    },
    setMode(text) {
      if (text === this.asText || !text && !fitsTheEditor(this.modelValue)) {
        return;
      }
      if (this.asText) {
        this.editorValue = toEditorEncoding(this.modelValue);
      }
      this.asText = text;
      if (text) {
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => this.fitHeight());
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SegmentInput.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SegmentInput.vue



SegmentInputvue_type_script_lang_ts.render = SegmentInputvue_type_template_id_2769cc76_render

/* harmony default export */ var SegmentInput = (SegmentInputvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SitePicker.vue?vue&type=template&id=04309da7

const SitePickervue_type_template_id_04309da7_hoisted_1 = {
  class: "fwdvf-section fwdvf-sites"
};
const SitePickervue_type_template_id_04309da7_hoisted_2 = {
  class: "fwdvf-radios"
};
const SitePickervue_type_template_id_04309da7_hoisted_3 = ["value", "checked", "onChange"];
const SitePickervue_type_template_id_04309da7_hoisted_4 = {
  key: 0,
  class: "sites_autocomplete"
};
const SitePickervue_type_template_id_04309da7_hoisted_5 = {
  key: 1
};
const SitePickervue_type_template_id_04309da7_hoisted_6 = {
  class: "sites_autocomplete"
};
const SitePickervue_type_template_id_04309da7_hoisted_7 = {
  class: "fwdvf-sites-pattern"
};
const SitePickervue_type_template_id_04309da7_hoisted_8 = ["aria-label", "placeholder"];
const SitePickervue_type_template_id_04309da7_hoisted_9 = ["disabled"];
const SitePickervue_type_template_id_04309da7_hoisted_10 = {
  key: 0,
  class: "fwdvf-hint"
};
const SitePickervue_type_template_id_04309da7_hoisted_11 = {
  key: 0,
  class: "fwdvf-hint"
};
const SitePickervue_type_template_id_04309da7_hoisted_12 = {
  key: 1,
  class: "fwdvf-site-list"
};
const SitePickervue_type_template_id_04309da7_hoisted_13 = {
  class: "fwdvf-muted"
};
const SitePickervue_type_template_id_04309da7_hoisted_14 = ["title", "aria-label", "onClick"];
const SitePickervue_type_template_id_04309da7_hoisted_15 = {
  key: 2,
  class: "fwdvf-hint"
};
function SitePickervue_type_template_id_04309da7_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SiteSelector = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SiteSelector");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SitePickervue_type_template_id_04309da7_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_SectionWebsites')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", SitePickervue_type_template_id_04309da7_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.modes, option => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("label", {
      key: option.key
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "radio",
      class: "with-gap",
      name: "fwdvf-site-mode",
      value: option.key,
      checked: _ctx.modelValue.mode === option.key,
      onChange: $event => _ctx.setMode(option.key)
    }, null, 40, SitePickervue_type_template_id_04309da7_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.label), 1)]);
  }), 128))]), _ctx.modelValue.mode === 'single' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SitePickervue_type_template_id_04309da7_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SiteSelector, {
    "model-value": _ctx.singleRef,
    "show-all-sites-item": false,
    "switch-site-on-select": false,
    "show-selected-site": true,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.setSingle($event))
  }, null, 8, ["model-value"])])) : _ctx.modelValue.mode === 'multiple' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SitePickervue_type_template_id_04309da7_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SitePickervue_type_template_id_04309da7_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SiteSelector, {
    "model-value": _ctx.addRef,
    placeholder: _ctx.translate('FeinwerkDeleteVisitsFilter_AddWebsite'),
    "show-all-sites-item": false,
    "switch-site-on-select": false,
    "show-selected-site": true,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.addSite($event))
  }, null, 8, ["model-value", "placeholder"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SitePickervue_type_template_id_04309da7_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.pattern = $event),
    type: "text",
    class: "browser-default",
    "aria-label": _ctx.translate('FeinwerkDeleteVisitsFilter_WebsitePattern'),
    placeholder: _ctx.translate('FeinwerkDeleteVisitsFilter_WebsitePattern'),
    onKeydown: _cache[3] || (_cache[3] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.addMatching(), ["prevent"]), ["enter"]))
  }, null, 40, SitePickervue_type_template_id_04309da7_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.pattern]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: !_ctx.pattern.trim(),
    onClick: _cache[4] || (_cache[4] = $event => _ctx.addMatching())
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_AddMatchingWebsites')), 9, SitePickervue_type_template_id_04309da7_hoisted_9), _ctx.addedCount !== null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", SitePickervue_type_template_id_04309da7_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.addedHintKey(_ctx.addedCount), _ctx.addedCount)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), !_ctx.modelValue.multiple.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", SitePickervue_type_template_id_04309da7_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_NoWebsitesSelected')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", SitePickervue_type_template_id_04309da7_hoisted_12, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.modelValue.multiple, id => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: id
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.nameOf(id)) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", SitePickervue_type_template_id_04309da7_hoisted_13, "(" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(id) + ")", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwdvf-remove",
      title: _ctx.translate('FeinwerkDeleteVisitsFilter_RemoveWebsite'),
      "aria-label": _ctx.translate('FeinwerkDeleteVisitsFilter_RemoveWebsiteNamed', _ctx.nameOf(id)),
      onClick: $event => _ctx.remove(id)
    }, "×", 8, SitePickervue_type_template_id_04309da7_hoisted_14)]);
  }), 128))]))])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", SitePickervue_type_template_id_04309da7_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_AllWebsitesHint', _ctx.allIds.length)), 1))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SitePicker.vue?vue&type=template&id=04309da7

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SitePicker.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



/* harmony default export */ var SitePickervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    modelValue: {
      type: Object,
      required: true
    },
    siteNames: {
      type: Object,
      required: true
    }
  },
  emits: ['update:modelValue'],
  components: {
    SiteSelector: external_CoreHome_["SiteSelector"]
  },
  data() {
    return {
      pattern: '',
      addedCount: null
    };
  },
  computed: {
    allIds() {
      return allSiteIds(this.siteNames);
    },
    modes() {
      return [{
        key: 'single',
        label: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SiteModeSingle')
      }, {
        key: 'multiple',
        label: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SiteModeMultiple')
      }, {
        key: 'all',
        label: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SiteModeAll')
      }];
    },
    singleRef() {
      const id = this.modelValue.single;
      return id === null ? undefined : {
        id,
        name: this.nameOf(id)
      };
    },
    addRef() {
      // An empty choice shows the placeholder and stops SiteSelector
      // from pre-selecting the current site.
      return {
        id: '',
        name: ''
      };
    }
  },
  methods: {
    addedHintKey: addedHintKey,
    nameOf(id) {
      var _this$siteNames$id;
      return (_this$siteNames$id = this.siteNames[id]) !== null && _this$siteNames$id !== void 0 ? _this$siteNames$id : `#${id}`;
    },
    update(changes) {
      this.$emit('update:modelValue', Object.assign(Object.assign({}, this.modelValue), changes));
    },
    setMode(mode) {
      const {
        single,
        multiple
      } = this.modelValue;
      // Start the list with the chosen website so switching modes keeps the selection.
      const prefill = mode === 'multiple' && multiple.length === 0 && single !== null ? [single] : multiple;
      this.update({
        mode,
        multiple: prefill
      });
    },
    toId(site) {
      if (!site || site.id === '' || site.id === 'all') {
        return null;
      }
      const id = Number(site.id);
      return Number.isNaN(id) ? null : id;
    },
    setSingle(site) {
      const id = this.toId(site);
      if (id !== null) {
        this.update({
          single: id
        });
      }
    },
    addSite(site) {
      const id = this.toId(site);
      if (id !== null) {
        this.addedCount = null;
        this.update({
          multiple: addSites(this.modelValue.multiple, [id])
        });
      }
    },
    addMatching() {
      const before = this.modelValue.multiple;
      const after = addSites(before, matchingSiteIds(this.siteNames, this.pattern));
      this.addedCount = after.length - before.length;
      this.update({
        multiple: after
      });
    },
    remove(id) {
      this.update({
        multiple: this.modelValue.multiple.filter(other => other !== id)
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SitePicker.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/SitePicker.vue



SitePickervue_type_script_lang_ts.render = SitePickervue_type_template_id_04309da7_render

/* harmony default export */ var SitePicker = (SitePickervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DeleteTab.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




















/* harmony default export */ var DeleteTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    initialSiteId: {
      type: Number,
      required: true
    },
    siteNames: {
      type: Object,
      required: true
    },
    confirmThreshold: {
      type: Number,
      required: true
    },
    defaultBatchSize: {
      type: Number,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    },
    fastCopy: {
      type: Boolean,
      required: true
    },
    template: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    ConfirmDeleteDialog: ConfirmDeleteDialog,
    ContentBlock: external_CoreHome_["ContentBlock"],
    DateRangeSelect: DateRangeSelect,
    Field: external_CorePluginsAdmin_["Field"],
    NoMatches: NoMatches,
    PreviewResult: PreviewResult,
    Progressbar: external_CoreHome_["Progressbar"],
    SaveButton: external_CorePluginsAdmin_["SaveButton"],
    SegmentInput: SegmentInput,
    SitePicker: SitePicker
  },
  data() {
    return {
      sites: {
        mode: 'single',
        single: this.initialSiteId || null,
        multiple: []
      },
      dates: Object.assign({
        preset: 'last7'
      }, rangeForPreset('last7', new Date())),
      segment: '',
      batchSize: '',
      attempted: false,
      previewing: false,
      confirming: false,
      creating: false,
      confirmOpen: false,
      preview: null,
      previewKey: '',
      error: null,
      refused: null,
      check: 0,
      counting: null
    };
  },
  computed: {
    allIds() {
      return allSiteIds(this.siteNames);
    },
    selectedIds() {
      return selectedSiteIds(this.sites, this.allIds);
    },
    idSitesParam() {
      return siteParam(this.sites, this.allIds);
    },
    segmentSiteId() {
      if (this.selectedIds.length) {
        return this.selectedIds[0];
      }
      return this.allIds.length ? this.allIds[0] : null;
    },
    selectedSitesText() {
      return sitesText(this.selectedIds, this.siteNames, this.allIds);
    },
    inputKey() {
      return previewInputKey(this.idSitesParam, this.dates.from, this.dates.to, this.segment);
    },
    currentPreview() {
      return this.preview && isPreviewFresh(this.previewKey, this.inputKey) ? this.preview : null;
    },
    hasMatches() {
      return !!this.currentPreview && this.currentPreview.total > 0;
    },
    confirmable() {
      return canConfirm(this.preview, this.previewKey, this.inputKey);
    },
    /**
     * What the action row's button acts on: the matches once counted, else the chosen websites
     * and days.
     */
    actionSummary() {
      if (this.currentPreview && this.currentPreview.total > 0) {
        return matchesText(this.currentPreview.total, this.currentPreview.visits_total);
      }
      return [this.selectedSitesText, dateRangeText(this.dates.from, this.dates.to)].filter(part => part !== '').join(' · ');
    },
    batchSizeHelp() {
      return `${Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_BatchSizeHelp')} ${Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_BatchSizeDefault', formatCount(this.defaultBatchSize))}`;
    },
    /** Why the last click did nothing: incomplete input, or a request that failed. */
    problem() {
      if (this.attempted && this.inputError) {
        return this.inputError;
      }
      return this.refused ? `${this.refused} ${Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_CountExactlyHint')}` : this.error;
    },
    countingText() {
      return this.counting ? countingText(this.counting.percent, this.counting.found) : '';
    },
    /** What the segment may match beside the intended visits, once more in the confirmation. */
    confirmWarnings() {
      const preview = this.currentPreview;
      return preview ? [wideText(preview.sites), maskedIpText(preview.ip_mask_bytes, this.segment)].filter(text => text !== '') : [];
    },
    inputError() {
      if (!this.selectedIds.length) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorNoSite');
      }
      const problem = rangeProblem(this.dates);
      if (problem) {
        return Object(external_CoreHome_["translate"])(problem.key, problem.value);
      }
      if (!this.segment.trim()) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorNoSegment');
      }
      if (isSegmentTooLong(this.segment)) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorSegmentTooLong', formatCount(SEGMENT_MAX_LENGTH));
      }
      if (hasEmptyCondition(this.segment.trim())) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorSegmentEmptyValue');
      }
      if (!isValidBatchSize(this.batchSize)) {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_SettingDefaultBatchSizeInvalid');
      }
      return null;
    }
  },
  watch: {
    template(template) {
      if (template) {
        this.applyTemplate(template);
      }
    },
    /** What was asked is no longer what the form says. */
    inputKey() {
      this.refused = null;
      if (this.previewing) {
        this.stopChecking();
      }
    }
  },
  beforeUnmount() {
    this.stopChecking();
  },
  methods: {
    formatCount: formatCount,
    dateRangeText: dateRangeText,
    applyTemplate(template) {
      this.sites = choiceFromIds(template.idSites, this.allIds);
      this.dates = {
        preset: 'custom',
        from: template.dateFrom,
        to: template.dateTo
      };
      this.segment = template.segment;
      this.preview = null;
      this.error = null;
      this.refused = null;
      this.attempted = false;
    },
    /**
     * Asks for one step after the other: a large website takes longer than one request may run.
     * fast: a fast copy of the raw data may answer, for trying out segments. confirming: the
     * confirmation follows. Returns whether there is a new answer.
     */
    async checkMatches(fast = true, confirming = false) {
      this.attempted = true;
      if (this.inputError) {
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => this.keepFocus());
        return false;
      }
      this.stopChecking();
      const {
        check,
        inputKey
      } = this;
      const inputs = [this.idSitesParam, this.segment.trim(), this.dates.from, this.dates.to];
      this.error = null;
      this.refused = null;
      this.previewing = true;
      this.confirming = confirming;
      try {
        const answer = await countInSteps(next => previewStep(...inputs, fast, next), () => this.check === check, step => {
          this.counting = {
            percent: step.percent,
            found: step.total || 0
          };
        });
        if (!answer) {
          return false;
        }
        this.refused = answer.refused;
        if (answer.refused) {
          return false;
        }
        this.preview = answer;
        this.previewKey = inputKey;
        if (!confirming) {
          Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => scrollToMatches());
        }
        return true;
      } catch (e) {
        if (this.fastCopy && fast && !this.counting && !isApiAnswer(e)) {
          // a quick count without an answer would get none again: the exact one takes short steps
          this.refused = errorMessage(e);
        } else {
          this.error = errorMessage(e);
        }
        return false;
      } finally {
        if (this.check === check) {
          this.stopChecking();
        }
      }
    },
    /** Ends the check, also one whose answer is on its way: it is not waited for. */
    stopChecking() {
      this.check += 1;
      this.previewing = false;
      this.confirming = false;
      this.counting = null;
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => this.keepFocus());
    },
    /** Only an exact count can be confirmed: it takes the place of a quick one first. */
    async askForConfirmation() {
      if (this.hasMatches && !this.confirmable && !(await this.checkMatches(false, true))) {
        return;
      }
      if (this.confirmable) {
        // not over another tab that was opened while it counted
        this.confirmOpen = this.$el.offsetParent !== null;
      } else if (this.currentPreview && !this.hasMatches) {
        Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => scrollToMatches());
      }
    },
    /** Checks again with a segment the page offers; the editor or text field takes it first. */
    async checkWith(segment) {
      this.segment = segment;
      await Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])();
      await this.checkMatches();
    },
    /** A button that was disabled or went away has lost the focus. */
    keepFocus() {
      const check = this.$refs.check;
      if (check && document.activeElement === document.body) {
        check.focus({
          preventScroll: true
        });
      }
    },
    async startDeletion() {
      if (this.creating || !this.currentPreview || !this.confirmable) {
        return;
      }
      // The batch size is not part of the preview key and may have changed since.
      if (this.inputError) {
        this.attempted = true;
        return;
      }
      this.creating = true;
      this.error = null;
      try {
        const {
          idjob
        } = await createJob(this.idSitesParam, this.segment.trim(), this.dates.from, this.dates.to, this.batchSize.trim(), this.currentPreview.checked_at, this.currentPreview.total);
        Jobs_store.watch(idjob);
        Jobs_store.run();
        // Show the job right away and bring it into view: its progress and its result appear
        // there. Errors are ignored: the loop's next response shows it anyway.
        getJob(idjob).then(job => {
          Jobs_store.show(job);
          return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])();
        }).then(() => scrollToRunning()).catch(() => undefined);
        this.preview = null;
      } catch (e) {
        this.error = startErrorMessage(e);
        if (!isApiAnswer(e)) {
          // if the server did make the job, it shows up as running
          Jobs_store.run();
        }
      } finally {
        this.creating = false;
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DeleteTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/DeleteTab.vue



DeleteTabvue_type_script_lang_ts.render = DeleteTabvue_type_template_id_38b8677d_render

/* harmony default export */ var DeleteTab = (DeleteTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.vue?vue&type=template&id=757e43cf

const FeedbackBarvue_type_template_id_757e43cf_hoisted_1 = ["title"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_2 = ["title"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_3 = ["title", "aria-label", "aria-pressed", "disabled", "onClick"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_4 = ["d"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_5 = ["title"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_6 = {
  class: "fwdvf-feedback__lead"
};
const FeedbackBarvue_type_template_id_757e43cf_hoisted_7 = ["href", "title"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_8 = ["href", "title"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_9 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true",
  focusable: "false"
};
const FeedbackBarvue_type_template_id_757e43cf_hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}, null, -1);
const FeedbackBarvue_type_template_id_757e43cf_hoisted_11 = ["d"];
const FeedbackBarvue_type_template_id_757e43cf_hoisted_12 = {
  class: "fwdvf-feedback__word"
};
function FeedbackBarvue_type_template_id_757e43cf_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.feedback.enabled || _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "row",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwdvf-feedback", {
      'is-voted': _ctx.vote !== '',
      'has-write-link': _ctx.hasWriteLink
    }])
  }, [_ctx.feedback.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    ref: "question",
    class: "fwdvf-feedback__question",
    title: _ctx.question
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.question), 9, FeedbackBarvue_type_template_id_757e43cf_hoisted_1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwdvf-feedback__short",
    title: _ctx.question,
    "aria-hidden": "true"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackQuestionShort')), 9, FeedbackBarvue_type_template_id_757e43cf_hoisted_2), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.choices, choice => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: choice,
      type: "button",
      class: "fwdvf-feedback__thumb",
      title: _ctx.label(choice),
      "aria-label": _ctx.label(choice),
      "aria-pressed": _ctx.vote === choice ? 'true' : 'false',
      disabled: _ctx.vote !== '',
      onClick: $event => _ctx.send(choice, $event)
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      "aria-hidden": "true",
      focusable: "false",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwdvf-feedback__icon--${choice}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.thumbPath
    }, null, 8, FeedbackBarvue_type_template_id_757e43cf_hoisted_4)], 2))], 8, FeedbackBarvue_type_template_id_757e43cf_hoisted_3);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    ref: "thanks",
    class: "fwdvf-feedback__thanks",
    role: "status",
    title: _ctx.hasWriteLink ? `${_ctx.thanks} ${_ctx.tr('FeedbackThanksDownLink')}` : _ctx.thanks
  }, [_ctx.hasWriteLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_757e43cf_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(`${_ctx.thanks} `), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    ref: "write",
    class: "fwdvf-feedback__write",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackThanksDownLink')), 9, FeedbackBarvue_type_template_id_757e43cf_hoisted_7)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 1)], 64))], 8, FeedbackBarvue_type_template_id_757e43cf_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    ref: "support",
    class: "fwdvf-feedback__support",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", FeedbackBarvue_type_template_id_757e43cf_hoisted_9, [FeedbackBarvue_type_template_id_757e43cf_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
    d: _ctx.helpPath
  }, null, 8, FeedbackBarvue_type_template_id_757e43cf_hoisted_11)])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_757e43cf_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Support')), 1)], 8, FeedbackBarvue_type_template_id_757e43cf_hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.vue?vue&type=template&id=757e43cf

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.vue?vue&type=script&lang=ts


const PLUGIN = 'FeinwerkDeleteVisitsFilter';
/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
// question mark of the help icon in the support link (footer variant A)
const HELP_PATH = 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
/** a question with less room than this (in pixels) that is cut gives way to the short one */
const ROOM = 160;
/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic) {
  return `${PLUGIN}.feedback.${topic}`;
}
function storedVote(topic, version) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}
/* harmony default export */ var FeedbackBarvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: {
      type: String,
      required: true
    },
    /** the question, already translated */
    question: {
      type: String,
      required: true
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    }
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version),
      resized: null
    };
  },
  computed: {
    choices() {
      return ['up', 'down'];
    },
    thumbPath() {
      return THUMB_PATH;
    },
    helpPath() {
      return HELP_PATH;
    },
    thanks() {
      if (!this.vote) {
        return '';
      }
      return this.hasWriteLink ? this.tr('FeedbackThanksDown') : this.tr('FeedbackThanks');
    },
    /**
     * After a thumb down the thanks ends with the link to the support, not the one beside it.
     * With the question switched off there is no thanks: an earlier vote changes nothing then.
     */
    hasWriteLink() {
      return this.feedback.enabled && this.vote === 'down' && this.feedback.supportUrl !== '';
    }
  },
  mounted() {
    this.fit();
    const row = this.$refs.row;
    if (row && typeof window.ResizeObserver === 'function') {
      // a hidden row has no width: it is measured when it appears
      this.resized = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(new window.ResizeObserver(() => this.fit()));
      this.resized.observe(row);
    }
  },
  beforeUnmount() {
    if (this.resized) {
      this.resized.disconnect();
    }
  },
  methods: {
    /**
     * is-narrow on a row that leaves the question only a scrap, or cuts the thanks: after a thumb
     * down the link in it then stays alone. Measured without the class.
     */
    fit() {
      const row = this.$refs.row;
      if (!row) {
        return;
      }
      row.classList.remove('is-narrow');
      const text = this.vote ? this.$refs.thanks : this.$refs.question;
      const scrap = !!text && (this.vote !== '' || text.clientWidth < ROOM);
      if (text && scrap && text.scrollWidth > text.clientWidth + 1) {
        row.classList.add('is-narrow');
      }
    },
    tr(key) {
      return Object(external_CoreHome_["translate"])(`${PLUGIN}_${key}`);
    },
    label(choice) {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote, event) {
      this.vote = vote;
      // the thumb goes: whoever voted by keyboard (no mouse click counted) or with a screen reader
      // (no pointer named) goes on at the link to the support, not at the top of the page
      const byKeyboard = event.detail === 0 || event.pointerType === '';
      this.$nextTick(() => {
        this.fit();
        const link = this.$refs.write || this.$refs.support;
        if (byKeyboard && link) {
          link.focus({
            preventScroll: true
          });
        }
      });
      try {
        const stored = {
          version: this.feedback.version,
          vote
        };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      external_CoreHome_["AjaxHelper"].post({
        method: `${PLUGIN}.sendFeedback`
      }, {
        topic: this.topic,
        vote
      }, {
        createErrorNotification: false,
        abortable: false
      }).catch(() => undefined);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.vue



FeedbackBarvue_type_script_lang_ts.render = FeedbackBarvue_type_template_id_757e43cf_render

/* harmony default export */ var FeedbackBar = (FeedbackBarvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.vue?vue&type=template&id=0dec62b8

const HistoryTabvue_type_template_id_0dec62b8_hoisted_1 = {
  class: "fwdvf-history"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_2 = {
  class: "fwdvf-history-filters"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_3 = {
  key: 1
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_4 = {
  key: 2,
  class: "fwdvf-history-nomatch"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_5 = {
  key: 3,
  class: "fwdvf-table-scroll"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_6 = {
  class: "entityTable dataTable fwdvf-table"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_7 = {
  class: "fwdvf-num"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_8 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_9 = {
  class: "fwdvf-nowrap"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_10 = ["title"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_11 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_12 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_13 = {
  key: 0,
  class: "fwdvf-nowrap"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_14 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_15 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_16 = {
  class: "fwdvf-nowrap"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_17 = ["title"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_18 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_19 = ["aria-expanded", "onClick"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_20 = ["onClick"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_21 = ["onClick"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_22 = ["data-label"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_23 = ["title"];
const HistoryTabvue_type_template_id_0dec62b8_hoisted_24 = {
  key: 0,
  class: "fwdvf-details"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_25 = {
  colspan: "7"
};
const HistoryTabvue_type_template_id_0dec62b8_hoisted_26 = {
  key: 0
};
const _hoisted_27 = {
  class: "fwdvf-code"
};
const _hoisted_28 = {
  key: 3
};
const _hoisted_29 = {
  class: "fwdvf-error"
};
const _hoisted_30 = {
  key: 4,
  class: "fwdvf-paging"
};
const _hoisted_31 = ["disabled"];
const _hoisted_32 = ["disabled"];
const _hoisted_33 = {
  class: "ui-confirm fwdvf-dialog"
};
const _hoisted_34 = ["value"];
const _hoisted_35 = ["value"];
function HistoryTabvue_type_template_id_0dec62b8_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Field = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Field");
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_RecalculateReports = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("RecalculateReports");
  const _component_ContentBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ContentBlock");
  const _component_MatomoDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("MatomoDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_0dec62b8_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ContentBlock, {
    "content-title": _ctx.translate('FeinwerkDeleteVisitsFilter_HistoryTitle')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", HistoryTabvue_type_template_id_0dec62b8_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Field, {
      uicontrol: "select",
      name: "fwdvf-filter-status",
      title: _ctx.translate('FeinwerkDeleteVisitsFilter_FilterStatus'),
      "model-value": _ctx.status,
      options: _ctx.statusOptions,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => {
        _ctx.status = $event;
        _ctx.reload(0);
      })
    }, null, 8, ["title", "model-value", "options"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Field, {
      uicontrol: "select",
      name: "fwdvf-filter-source",
      title: _ctx.translate('FeinwerkDeleteVisitsFilter_FilterSource'),
      "model-value": _ctx.source,
      options: _ctx.sourceOptions,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => {
        _ctx.source = $event;
        _ctx.reload(0);
      })
    }, null, 8, ["title", "model-value", "options"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[2] || (_cache[2] = $event => _ctx.reload(_ctx.offset))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Refresh')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
      loading: _ctx.loading
    }, null, 8, ["loading"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: 0,
      severity: "danger"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error), 1)]),
      _: 1
    })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.loading && !_ctx.error && _ctx.jobs.length === 0 && !_ctx.filtered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_0dec62b8_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_HistoryEmpty')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.loading && !_ctx.error && _ctx.jobs.length === 0 && _ctx.filtered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_0dec62b8_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_HistoryNoMatch')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[3] || (_cache[3] = $event => _ctx.showAll())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_FilterShowAll')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.jobs.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_0dec62b8_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", HistoryTabvue_type_template_id_0dec62b8_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnCreated')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnWebsites')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnDateRange')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnStatus')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", HistoryTabvue_type_template_id_0dec62b8_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnDeleted')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnActions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ColumnSegment')), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.jobs, job => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: job.idjob
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnCreated')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_0dec62b8_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.formatUtc(job.created_at)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: "fwdvf-sub",
        title: _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnBy')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.byText(job)), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_10)], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_8), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwdvf-sites-cell",
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnWebsites')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sitesText(job.idsites, _ctx.siteNames, _ctx.allIds)), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_11), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwdvf-range-cell",
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnDateRange')
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.dateRangeParts(job.date_from, job.date_to), (part, index) => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
          key: index
        }, [part.date ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", HistoryTabvue_type_template_id_0dec62b8_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(part.text), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
          key: 1
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(part.text), 1)], 64))], 64);
      }), 128))], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_12), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnStatus')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwdvf-status fwdvf-status-${job.status}`)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusLabel(job.status)), 3)], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_14), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwdvf-num",
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnDeleted')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_0dec62b8_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.formatCount(job.deleted_visits)), 1), _ctx.durationText(job) !== '-' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 0,
        class: "fwdvf-sub fwdvf-nowrap",
        title: _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnDuration')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.durationText(job)), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_17)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_15), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwdvf-actions",
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnActions')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: "",
        "aria-expanded": _ctx.isExpanded(job.idjob) ? 'true' : 'false',
        onClick: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.toggle(job.idjob), ["prevent"])
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Details')), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_19), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: "",
        onClick: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.useTemplate(job), ["prevent"])
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_UseAsTemplate')), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_20), job.status === 'failed' && _ctx.retrying.indexOf(job.idjob) === -1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 0,
        href: "",
        onClick: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.askRetry(job), ["prevent"])
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RetryJob')), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_21)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_18), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        "data-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ColumnSegment')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", {
        class: "fwdvf-code fwdvf-segment-cell",
        title: job.segment
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(job.segment), 9, HistoryTabvue_type_template_id_0dec62b8_hoisted_23)], 8, HistoryTabvue_type_template_id_0dec62b8_hoisted_22)]), _ctx.expanded.indexOf(job.idjob) !== -1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", HistoryTabvue_type_template_id_0dec62b8_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", HistoryTabvue_type_template_id_0dec62b8_hoisted_25, [job.segment ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_0dec62b8_hoisted_26, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmSegmentLabel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' ') + " "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", _hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(job.segment), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DetailsSteps', _ctx.formatCount(job.batches), _ctx.formatCount(job.invalidated_dates), _ctx.formatCount(job.batch_size))), 1), _ctx.rowsOf(job).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DeletedRows')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.rowsOf(job), row => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
          key: row.table
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DeletedRowsItem', row.table, _ctx.formatCount(row.count))), 1);
      }), 128))])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), job.messages.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 2
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DetailsMessages')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(job.messages, (message, index) => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
          key: index
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.messageText(message)), 1);
      }), 128))])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), job.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_28, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_29, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_DetailsError')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(job.error), 1)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), job.may_need_recalculation ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_RecalculateReports, {
        key: 4,
        "id-job": job.idjob,
        "several-sites": job.idsites.length > 1,
        "reports-by-cron-only": _ctx.reportsByCronOnly,
        "open-reports": _ctx.openReports
      }, null, 8, ["id-job", "several-sites", "reports-by-cron-only", "open-reports"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64);
    }), 128))])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.offset > 0 || _ctx.hasMore ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_30, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      disabled: _ctx.offset === 0,
      onClick: _cache[4] || (_cache[4] = $event => _ctx.reload(_ctx.offset - _ctx.limit))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Previous')), 9, _hoisted_31), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      disabled: !_ctx.hasMore,
      onClick: _cache[5] || (_cache[5] = $event => _ctx.reload(_ctx.offset + _ctx.limit))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_Next')), 9, _hoisted_32)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  }, 8, ["content-title"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_MatomoDialog, {
    modelValue: _ctx.retryOpen,
    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.retryOpen = $event),
    options: {
      focusSelector: '.modal.open .modal-footer a:last-child'
    },
    onYes: _cache[7] || (_cache[7] = $event => _ctx.retry())
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_33, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RetryJobConfirm', _ctx.retryTarget ? _ctx.retryTarget.idjob : '', _ctx.retryTarget ? _ctx.formatCount(_ctx.retryTarget.deleted_visits) : '')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RetryStartedBefore')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "yes",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_RetryJobConfirmYes')
    }, null, 8, _hoisted_34), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "no",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_Cancel')
    }, null, 8, _hoisted_35)])]),
    _: 1
  }, 8, ["modelValue", "options"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.vue?vue&type=template&id=0dec62b8

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/RecalculateReports.vue?vue&type=template&id=0f16652c

const RecalculateReportsvue_type_template_id_0f16652c_hoisted_1 = {
  class: "fwdvf-recalculate"
};
const RecalculateReportsvue_type_template_id_0f16652c_hoisted_2 = {
  key: 0,
  class: "fwdvf-hint"
};
const RecalculateReportsvue_type_template_id_0f16652c_hoisted_3 = {
  key: 2,
  class: "fwdvf-recalculate-row"
};
const RecalculateReportsvue_type_template_id_0f16652c_hoisted_4 = ["disabled"];
const RecalculateReportsvue_type_template_id_0f16652c_hoisted_5 = {
  "aria-live": "polite"
};
function RecalculateReportsvue_type_template_id_0f16652c_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_OpenInTime = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("OpenInTime");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", RecalculateReportsvue_type_template_id_0f16652c_hoisted_1, [_ctx.days === null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", RecalculateReportsvue_type_template_id_0f16652c_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RecalculateHint')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.openReports && _ctx.days !== 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "warning"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_OpenInTime, {
      "open-reports": _ctx.openReports
    }, null, 8, ["open-reports"])]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.days === null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", RecalculateReportsvue_type_template_id_0f16652c_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.running,
    onClick: _cache[0] || (_cache[0] = $event => _ctx.recalculate())
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RecalculateReports')), 9, RecalculateReportsvue_type_template_id_0f16652c_hoisted_4), _ctx.running ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ActivityIndicator, {
    key: 0,
    loading: true,
    "loading-message": _ctx.progressText
  }, null, 8, ["loading-message"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RecalculateReportsvue_type_template_id_0f16652c_hoisted_5, [_ctx.days !== null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: _ctx.days > 0 ? 'success' : 'info'
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.doneText), 1)]),
    _: 1
  }, 8, ["severity"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/RecalculateReports.vue?vue&type=template&id=0f16652c

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/OpenInTime.vue?vue&type=template&id=13fbd6de

const OpenInTimevue_type_template_id_13fbd6de_hoisted_1 = {
  key: 0,
  class: "fwdvf-code fwdvf-nowrap"
};
function OpenInTimevue_type_template_id_13fbd6de_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.parts[0]), 1), _ctx.parts.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", OpenInTimevue_type_template_id_13fbd6de_hoisted_1, "./console core:archive")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.parts[1]), 1)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/OpenInTime.vue?vue&type=template&id=13fbd6de

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/OpenInTime.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



/** Stands for the command in the translated sentence. */
const COMMAND_MARK = '\u0001';
/** Changed reports have to be opened before Matomo deletes their raw data, else they are empty. */
/* harmony default export */ var OpenInTimevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    openReports: {
      type: Object,
      required: true
    }
  },
  computed: {
    parts() {
      const days = formatCount(this.openReports.days);
      return this.openReports.cron ? [Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_OpenInTimeCron', days)] : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_OpenInTime', days, COMMAND_MARK).split(COMMAND_MARK);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/OpenInTime.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/OpenInTime.vue



OpenInTimevue_type_script_lang_ts.render = OpenInTimevue_type_template_id_13fbd6de_render

/* harmony default export */ var OpenInTime = (OpenInTimevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/RecalculateReports.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */





/* harmony default export */ var RecalculateReportsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idJob: {
      type: Number,
      required: true
    },
    severalSites: {
      type: Boolean,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    },
    openReports: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    OpenInTime: OpenInTime
  },
  data() {
    return {
      running: false,
      next: 0,
      steps: 0,
      days: null,
      skipped: [],
      error: null
    };
  },
  computed: {
    progressText() {
      const percent = this.steps > 0 ? Math.floor(100 * this.next / this.steps) : 0;
      return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RecalculateRunning', formatPercent(percent));
    },
    skippedText() {
      const months = monthsText(this.skipped);
      return this.severalSites ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RecalculateSkippedSome', months) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RecalculateSkipped', months);
    },
    doneText() {
      if (this.days) {
        return [Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RecalculateDone', formatCount(this.days)), reportsText(this.reportsByCronOnly), this.skipped.length ? this.skippedText : ''].filter(text => text !== '').join(' ');
      }
      return this.skipped.length ? this.skippedText : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RecalculateNothing');
    }
  },
  methods: {
    /** Many websites and years take several requests; each one continues where the last stopped. */
    async recalculate() {
      this.running = true;
      this.next = 0;
      this.steps = 0;
      this.days = null;
      this.error = null;
      let days = 0;
      const skipped = new Set();
      try {
        let done = false;
        while (!done) {
          // eslint-disable-next-line no-await-in-loop
          const result = await recalculateReports(this.idJob, this.next);
          days += result.days;
          result.skipped_months.forEach(month => skipped.add(month));
          this.next = result.next;
          this.steps = result.steps;
          done = result.done;
        }
        this.skipped = Array.from(skipped).sort();
        this.days = days;
      } catch (e) {
        this.error = errorMessage(e);
      } finally {
        this.running = false;
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/RecalculateReports.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/RecalculateReports.vue



RecalculateReportsvue_type_script_lang_ts.render = RecalculateReportsvue_type_template_id_0f16652c_render

/* harmony default export */ var RecalculateReports = (RecalculateReportsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */











const STATUSES = ['queued', 'running', 'held', 'done', 'cancelled', 'failed'];
/* harmony default export */ var HistoryTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    siteNames: {
      type: Object,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    },
    openReports: {
      type: Object,
      default: null
    }
  },
  emits: ['use-template'],
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    ContentBlock: external_CoreHome_["ContentBlock"],
    Field: external_CorePluginsAdmin_["Field"],
    MatomoDialog: external_CoreHome_["MatomoDialog"],
    RecalculateReports: RecalculateReports
  },
  data() {
    return {
      jobs: [],
      offset: 0,
      hasMore: false,
      status: '',
      source: '',
      loading: false,
      error: null,
      expanded: [],
      request: 0,
      pendingOffset: 0,
      retrying: [],
      retryOpen: false,
      retryTarget: null
    };
  },
  computed: {
    limit() {
      return 20;
    },
    allIds() {
      return allSiteIds(this.siteNames);
    },
    statusOptions() {
      return [{
        key: '',
        value: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_FilterAll')
      }].concat(STATUSES.map(status => ({
        key: status,
        value: statusLabel(status)
      })));
    },
    sourceOptions() {
      return [{
        key: '',
        value: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_FilterAll')
      }, {
        key: 'ui',
        value: sourceLabel('ui')
      }, {
        key: 'console',
        value: sourceLabel('console')
      }, {
        key: 'api',
        value: sourceLabel('api')
      }, {
        key: 'visitorlog',
        value: sourceLabel('visitorlog')
      }];
    },
    filtered() {
      return this.status !== '' || this.source !== '';
    },
    /** Changes when a deletion starts or finishes, so the list follows the running jobs. */
    queueVersion() {
      const active = Jobs_store.state.active.map(job => `${job.idjob}:${job.status}`).join(',');
      return `${Jobs_store.state.finishedCount}|${active}`;
    }
  },
  watch: {
    queueVersion() {
      this.reload(this.pendingOffset);
    }
  },
  created() {
    this.reload(0);
  },
  methods: {
    formatCount: formatCount,
    formatUtc: formatUtc,
    dateRangeParts: dateRangeParts,
    showAll() {
      this.status = '';
      this.source = '';
      this.reload(0);
    },
    isExpanded(idJob) {
      return this.expanded.indexOf(idJob) !== -1;
    },
    messageText: messageText,
    sitesText: sitesText,
    statusLabel: statusLabel,
    async reload(offset) {
      this.request += 1;
      this.pendingOffset = Math.max(0, offset);
      const {
        request
      } = this;
      this.loading = true;
      this.error = null;
      try {
        // One more than shown tells whether there is a next page.
        const rows = await getJobs(Math.max(0, offset), this.limit + 1, this.status, this.source);
        if (request !== this.request) {
          return;
        }
        this.offset = Math.max(0, offset);
        this.hasMore = rows.length > this.limit;
        this.jobs = rows.slice(0, this.limit);
      } catch (e) {
        if (request === this.request) {
          this.error = errorMessage(e);
        }
      } finally {
        if (request === this.request) {
          this.loading = false;
        }
      }
    },
    byText(job) {
      const source = sourceLabel(job.source);
      if (!job.created_by) {
        return source;
      }
      return job.source === 'ui' ? job.created_by : `${source} (${job.created_by})`;
    },
    durationText(job) {
      const seconds = durationSeconds(job.started_at, job.finished_at, Date.now());
      return seconds === null ? '-' : formatDuration(seconds);
    },
    rowsOf(job) {
      const rows = normalizeRows(job.deleted_rows);
      return Object.keys(rows).sort().map(table => ({
        table,
        count: rows[table]
      }));
    },
    toggle(idJob) {
      this.expanded = this.expanded.indexOf(idJob) === -1 ? this.expanded.concat([idJob]) : this.expanded.filter(id => id !== idJob);
    },
    useTemplate(job) {
      const template = {
        idJob: job.idjob,
        idSites: job.idsites.slice(),
        segment: job.segment,
        dateFrom: job.date_from,
        dateTo: job.date_to
      };
      this.$emit('use-template', template);
    },
    askRetry(job) {
      if (this.retrying.indexOf(job.idjob) !== -1) {
        return;
      }
      this.retryTarget = job;
      this.retryOpen = true;
    },
    async retry() {
      const job = this.retryTarget;
      if (job === null || this.retrying.indexOf(job.idjob) !== -1) {
        return;
      }
      this.retrying = this.retrying.concat([job.idjob]);
      this.error = null;
      try {
        const retried = await retryJob(job.idjob);
        Jobs_store.watch(job.idjob);
        Jobs_store.show(retried);
        Jobs_store.run();
        await this.reload(this.pendingOffset);
      } catch (e) {
        this.error = startErrorMessage(e);
        if (!isApiAnswer(e)) {
          // if the server did queue it again, it shows up as running or with its result
          Jobs_store.watch(job.idjob);
          Jobs_store.run();
        }
      } finally {
        this.retrying = this.retrying.filter(id => id !== job.idjob);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.vue



HistoryTabvue_type_script_lang_ts.render = HistoryTabvue_type_template_id_0dec62b8_render

/* harmony default export */ var HistoryTab = (HistoryTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.vue?vue&type=template&id=baf264ca

const RunningJobsvue_type_template_id_baf264ca_hoisted_1 = {
  class: "fwdvf-running"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_2 = {
  class: "fwdvf-results",
  "aria-live": "polite"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_3 = {
  class: "fwdvf-result"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_4 = {
  class: "fwdvf-result-text"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_5 = {
  key: 0
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_6 = ["onClick"];
const RunningJobsvue_type_template_id_baf264ca_hoisted_7 = ["aria-label", "title", "onClick"];
const RunningJobsvue_type_template_id_baf264ca_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const RunningJobsvue_type_template_id_baf264ca_hoisted_9 = [RunningJobsvue_type_template_id_baf264ca_hoisted_8];
const RunningJobsvue_type_template_id_baf264ca_hoisted_10 = {
  class: "fwdvf-running-head"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_11 = {
  class: "fwdvf-running-heading"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_12 = ["disabled", "onClick"];
const RunningJobsvue_type_template_id_baf264ca_hoisted_13 = {
  class: "fwdvf-muted"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_14 = {
  key: 0,
  class: "fwdvf-muted"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_15 = ["title"];
const RunningJobsvue_type_template_id_baf264ca_hoisted_16 = {
  key: 1,
  class: "fwdvf-muted"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_17 = {
  key: 1,
  class: "fwdvf-hint"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_18 = {
  class: "fwdvf-hint"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_19 = {
  class: "ui-confirm fwdvf-dialog"
};
const RunningJobsvue_type_template_id_baf264ca_hoisted_20 = ["value"];
const RunningJobsvue_type_template_id_baf264ca_hoisted_21 = ["value"];
function RunningJobsvue_type_template_id_baf264ca_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_OpenInTime = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("OpenInTime");
  const _component_Progressbar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Progressbar");
  const _component_ContentBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ContentBlock");
  const _component_MatomoDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("MatomoDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", RunningJobsvue_type_template_id_baf264ca_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RunningJobsvue_type_template_id_baf264ca_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.results, job => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: job.idjob,
      severity: _ctx.resultSeverity(job)
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RunningJobsvue_type_template_id_baf264ca_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", RunningJobsvue_type_template_id_baf264ca_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.outcomeText(job)), 1), _ctx.changesReports(job) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", RunningJobsvue_type_template_id_baf264ca_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.reportsText(_ctx.reportsByCronOnly)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "btn btn-outline fwdvf-result-history",
        onClick: $event => _ctx.$emit('show-history', job.idjob)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_ResultShowInHistory')), 9, RunningJobsvue_type_template_id_baf264ca_hoisted_6), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwdvf-result-dismiss",
        "aria-label": _ctx.translate('FeinwerkDeleteVisitsFilter_ResultDismiss'),
        title: _ctx.translate('FeinwerkDeleteVisitsFilter_ResultDismiss'),
        onClick: $event => _ctx.dismiss(job.idjob)
      }, RunningJobsvue_type_template_id_baf264ca_hoisted_9, 8, RunningJobsvue_type_template_id_baf264ca_hoisted_7)])]),
      _: 2
    }, 1032, ["severity"]);
  }), 128)), _ctx.openReports && _ctx.results.some(_ctx.changesReports) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: "warning"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_OpenInTime, {
      "open-reports": _ctx.openReports
    }, null, 8, ["open-reports"])]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.jobs.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ContentBlock, {
    key: 0,
    "content-title": _ctx.translate('FeinwerkDeleteVisitsFilter_RunningTitle')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.jobs, job => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: job.idjob,
        class: "fwdvf-running-job"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RunningJobsvue_type_template_id_baf264ca_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", RunningJobsvue_type_template_id_baf264ca_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_RunningJob', job.idjob)) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwdvf-status fwdvf-status-${job.status}`)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusLabel(job.status)), 3)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "btn btn-outline fwdvf-cancel",
        disabled: _ctx.cancelling.indexOf(job.idjob) !== -1,
        onClick: $event => _ctx.askCancel(job.idjob)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CancelJob')), 9, RunningJobsvue_type_template_id_baf264ca_hoisted_12)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", RunningJobsvue_type_template_id_baf264ca_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sitesText(job.idsites, _ctx.siteNames, _ctx.allIds)) + " · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dateRangeText(job.date_from, job.date_to)), 1), job.segment ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", RunningJobsvue_type_template_id_baf264ca_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", {
        class: "fwdvf-code fwdvf-segment-cell",
        title: job.segment
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(job.segment), 9, RunningJobsvue_type_template_id_baf264ca_hoisted_15)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Progressbar, {
        progress: _ctx.progressOf(job),
        label: _ctx.labelOf(job)
      }, null, 8, ["progress", "label"]), _ctx.detailsOf(job) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", RunningJobsvue_type_template_id_baf264ca_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.detailsOf(job)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), job.status === 'held' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
        key: 2,
        severity: "warning"
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_HeldHint')), 1)]),
        _: 1
      })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.stalledText(job) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
        key: 3,
        severity: "warning"
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.stalledText(job)), 1)]),
        _: 2
      }, 1024)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
    }), 128)), _ctx.state.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: 0,
      severity: "danger"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.connectionErrorText), 1)]),
      _: 1
    })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.state.busy && !_ctx.anyStalled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", RunningJobsvue_type_template_id_baf264ca_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_BusyHint')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", RunningJobsvue_type_template_id_baf264ca_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.backgroundHint), 1)]),
    _: 1
  }, 8, ["content-title"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_MatomoDialog, {
    modelValue: _ctx.confirmOpen,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.confirmOpen = $event),
    options: {
      focusSelector: '.modal.open .modal-footer a:last-child'
    },
    onYes: _cache[1] || (_cache[1] = $event => _ctx.cancel())
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RunningJobsvue_type_template_id_baf264ca_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkDeleteVisitsFilter_CancelJobConfirm')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "yes",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmCancelYes')
    }, null, 8, RunningJobsvue_type_template_id_baf264ca_hoisted_20), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "button",
      role: "no",
      value: _ctx.translate('FeinwerkDeleteVisitsFilter_ConfirmCancelNo')
    }, null, 8, RunningJobsvue_type_template_id_baf264ca_hoisted_21)])]),
    _: 1
  }, 8, ["modelValue", "options"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.vue?vue&type=template&id=baf264ca

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */












/* harmony default export */ var RunningJobsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    siteNames: {
      type: Object,
      required: true
    },
    backgroundBudget: {
      type: Number,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    },
    openReports: {
      type: Object,
      default: null
    },
    rawDataFirstDay: {
      type: String,
      default: null
    }
  },
  emits: ['show-history'],
  components: {
    Alert: external_CoreHome_["Alert"],
    ContentBlock: external_CoreHome_["ContentBlock"],
    MatomoDialog: external_CoreHome_["MatomoDialog"],
    OpenInTime: OpenInTime,
    Progressbar: external_CoreHome_["Progressbar"]
  },
  data() {
    return {
      confirmOpen: false,
      cancelTarget: null,
      cancelling: []
    };
  },
  computed: {
    state() {
      return Jobs_store.state;
    },
    jobs() {
      return Jobs_store.state.active;
    },
    results() {
      return JobResults.state.list;
    },
    allIds() {
      return allSiteIds(this.siteNames);
    },
    /** The generic transport text needs no "(...)" inside the retry sentence. */
    connectionErrorText() {
      const error = Jobs_store.state.error || '';
      return error === Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_RequestFailed') ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ConnectionErrorGeneric') : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ConnectionError', error);
    },
    /**
     * A stalled job replaces the "another process is working" hint, which would not be true then.
     */
    anyStalled() {
      return this.jobs.some(job => this.stalledText(job) !== '');
    },
    backgroundHint() {
      return this.backgroundBudget > 0 ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_BackgroundHint') : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_BackgroundOffHint', './console feinwerkdeletevisitsfilter:work');
    }
  },
  methods: {
    statusLabel: statusLabel,
    sitesText: sitesText,
    dateRangeText: dateRangeText,
    resultSeverity: resultSeverity,
    reportsText: reportsText,
    changesReports(job) {
      return job.deleted_visits > 0 && job.status !== 'failed' && reachesRawData(this.rawDataFirstDay, job.date_to);
    },
    outcomeText(job) {
      if (job.status === 'done') {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_JobFinished', job.idjob, formatCount(job.deleted_visits));
      }
      if (job.status === 'failed') {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorJobFailed', job.idjob, job.error || '');
      }
      return job.deleted_visits > 0 ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_JobCancelled', job.idjob, formatCount(job.deleted_visits)) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ErrorJobCancelled', job.idjob);
    },
    /** Hides a result line; the focus moves to the next line's button, else to the current tab. */
    dismiss(idJob) {
      const index = this.results.findIndex(job => job.idjob === idJob);
      JobResults.dismiss(idJob);
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => {
        const buttons = this.$el.querySelectorAll('.fwdvf-result-history');
        const next = buttons[Math.min(index, buttons.length - 1)] || document.querySelector('.fwdvf-tab-active');
        if (next) {
          next.focus();
        }
      });
    },
    /**
     * No progress for a while: a step died while it held the runner lock, which frees itself after
     * 10 minutes. Says since when, that the deletion goes on by itself and what the user can do.
     * The state's samples change with every processJobs response, so this is evaluated again on
     * each poll.
     */
    stalledText(job) {
      if (job.status !== 'running') {
        return '';
      }
      const since = stalledSince(Jobs_store.state.progressAt[job.idjob], Date.now());
      return since === null ? '' : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_StalledHint', formatLocalDateTime(since));
    },
    progressOf(job) {
      return progress_percent(job.deleted_visits, job.estimated_visits);
    },
    labelOf(job) {
      if (job.status === 'queued') {
        return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_StatusQueued');
      }
      if (job.estimated_visits === null) {
        return job.deleted_visits > 0 ? Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ProgressLabelNoEstimate', formatCount(job.deleted_visits)) : Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_CountingVisits');
      }
      return Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ProgressLabel', formatCount(job.deleted_visits), formatCount(job.estimated_visits));
    },
    detailsOf(job) {
      const parts = [];
      if (job.sites_total > 1) {
        var _this$siteNames$idSit;
        const index = Math.min(job.site_index, job.sites_total - 1);
        const idSite = job.idsites[index];
        parts.push(Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ProgressSiteName', index + 1, job.sites_total, (_this$siteNames$idSit = this.siteNames[idSite]) !== null && _this$siteNames$idSit !== void 0 ? _this$siteNames$idSit : `#${idSite}`));
      }
      const perSecond = rate(Jobs_store.state.samples[job.idjob] || []);
      if (perSecond !== null) {
        parts.push(Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ProgressRate', formatRate(perSecond)));
        const eta = etaSeconds(job.deleted_visits, job.estimated_visits, perSecond);
        if (eta !== null) {
          parts.push(Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_ProgressRemaining', formatDuration(eta)));
        }
      }
      return parts.join(' · ');
    },
    askCancel(idJob) {
      this.cancelTarget = idJob;
      this.confirmOpen = true;
    },
    async cancel() {
      const idJob = this.cancelTarget;
      if (idJob === null) {
        return;
      }
      this.cancelling.push(idJob);
      try {
        await Jobs_store.cancel(idJob);
      } catch (e) {
        external_CoreHome_["NotificationsStore"].show({
          message: external_CoreHome_["Matomo"].helper.htmlEntities(errorMessage(e)),
          context: 'error',
          id: 'fwdvf-cancel',
          type: 'transient'
        });
      } finally {
        this.cancelling = this.cancelling.filter(id => id !== idJob);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.vue



RunningJobsvue_type_script_lang_ts.render = RunningJobsvue_type_template_id_baf264ca_render

/* harmony default export */ var RunningJobs = (RunningJobsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */







/* harmony default export */ var Managevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    initialSiteId: {
      type: Number,
      required: true
    },
    siteNames: {
      type: Object,
      required: true
    },
    activeJobs: {
      type: Array,
      required: true
    },
    confirmThreshold: {
      type: Number,
      required: true
    },
    backgroundBudget: {
      type: Number,
      required: true
    },
    defaultBatchSize: {
      type: Number,
      required: true
    },
    reportsByCronOnly: {
      type: Boolean,
      required: true
    },
    openReports: {
      type: Object,
      default: null
    },
    rawDataFirstDay: {
      type: String,
      default: null
    },
    fastCopy: {
      type: Boolean,
      required: true
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    }
  },
  components: {
    Alert: external_CoreHome_["Alert"],
    ContentBlock: external_CoreHome_["ContentBlock"],
    DeleteTab: DeleteTab,
    FeedbackBar: FeedbackBar,
    HistoryTab: HistoryTab,
    RunningJobs: RunningJobs
  },
  data() {
    return {
      template: null
    };
  },
  computed: {
    tab() {
      return external_CoreHome_["MatomoUrl"].hashParsed.value.tab === 'history' ? 'history' : 'delete';
    },
    tabs() {
      return [{
        id: 'delete',
        label: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_TabDelete')
      }, {
        id: 'history',
        label: Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_TabHistory')
      }];
    }
  },
  created() {
    // After a reload during a deletion the page continues where it was.
    Jobs_store.setActive(this.activeJobs);
    if (Jobs_store.state.active.length > 0) {
      Jobs_store.run();
    }
  },
  methods: {
    setTab(tab) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        tab
      }));
    },
    // The History panel exists only while it is shown; no reference to a missing element.
    panelId(id) {
      return id === 'delete' || this.tab === id ? `fwdvf-panel-${id}` : undefined;
    },
    // Arrow keys move between the tabs (WAI-ARIA tabs pattern): the next tab opens, gets the focus.
    moveTab(index, step) {
      const next = this.tabs[(index + step + this.tabs.length) % this.tabs.length];
      this.setTab(next.id);
      const button = document.getElementById(`fwdvf-tab-${next.id}`);
      if (button) {
        button.focus();
      }
    },
    useTemplate(template) {
      this.template = template;
      this.setTab('delete');
      external_CoreHome_["NotificationsStore"].show({
        message: external_CoreHome_["Matomo"].helper.htmlEntities(Object(external_CoreHome_["translate"])('FeinwerkDeleteVisitsFilter_TemplateApplied', template.idJob)),
        context: 'info',
        id: 'fwdvf-template',
        type: 'transient'
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.vue



Managevue_type_script_lang_ts.render = render

/* harmony default export */ var Manage = (Managevue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkDeleteVisitsFilter/vue/src/index.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib-no-default.js




/***/ })

/******/ });
});
//# sourceMappingURL=FeinwerkDeleteVisitsFilter.umd.js.map