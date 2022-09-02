import Vue from 'vue'
import {
    addShowAllToFirst,
    baseFormatOptionLabel,
    DICT_DATA_CSS_CLASS,
    CHANGE_BIT_FLAG,
    clearFormValidate,
    dictValueTypeToInteger, equalsObj,
    findRowIndexInListFromAttrName,
    formatOssUrl, ifNull,
    isInArray,
    isInvalid,
    isNullOrUndefined,
    mergeFromObject, notNullAndNotUndefined, parseTime,
    resetSksTableBefore,
    safeGet,
    safeGetNullEmpty,
    safeGetStr,
    setSksTableDataByPage,
    strIfEmpty,
    strIsEmpty,
    strLength, generateUUID, initListVueVirtualUUID
} from "./lib/core";
import {newTableColumnList} from "./lib/sks-model-utils";
import './lib/style/sks-main.css'
import './lib/style/element-ui.css'
import {isExternal} from "./lib/validate";
import {msgError, msgInfo, msgLoading, msgSuccess} from "./lib/modal";
import {resetForm} from "./lib/ref";
import {absNumber, negateNumber} from "./lib/sks-number-utils";
import {request, sksConfig} from "./lib/sksConfig";
import {rowStyleElTable} from "./lib/sks-app-utils";


const sksUtils={
    parseTime,
    notNullAndNotUndefined,
    isNullOrUndefined,
    ifNull,
    strIsEmpty,
    strIfEmpty,
    equalsObj,
    strLength,
    baseFormatOptionLabel,
    isExternal,
    safeGet,
    safeGetStr,
    safeGetNullEmpty,
    formatOssUrl,
    mergeFromObject,
    isInArray,
    findRowIndexInListFromAttrName,
    isInvalid,
    dictValueTypeToInteger,
    addShowAllToFirst,

    //modelUtils
    newTableColumnList,

    //numberUtils
    negateNumber,
    absNumber,

    //sksTable
    resetSksTableBefore,
    setSksTableDataByPage,
    rowStyleElTable,
    generateUUID,
    initListVueVirtualUUID,

    //modal
    msgError,
    msgSuccess,
    msgLoading,
    msgInfo,



    //constants
    CHANGE_BIT_FLAG,
    DICT_DATA_CSS_CLASS,
}


Vue.prototype.clearFormValidate=clearFormValidate
//ref
Vue.prototype.resetForm=resetForm

Vue.prototype.sksUtils=sksUtils

//配置信息,基础配置/缓存配置
Vue.prototype.sksConfig=sksConfig

import SksButton from "./lib/ui/sks-button/index.vue";
import SksDateYmdRange from "./lib/ui/sks-date-ymd-range/index.vue";
import SksImageUseImgUrl from './lib/ui/sks-image-use-img-url/index.js'
import SksTablePropTable from './lib/ui/core/sks-table-prop-table.vue'
import SksDictLabelTag from './lib/ui/sks-dict-label-tag/index.js'
import SksRightToolbar from './lib/ui/sks-right-toolbar/index.js'
import SksTable from './lib/ui/sks-table/index.js'
import SksPagination from './lib/ui/sks-pagination/index.js'
import SksSelectSingleByLookupController from './lib/ui/sks-select-single-by-lookup-controller/index.js'
import SksSelectMultipleByLookupService from "./lib/ui/sks-select-multiple-by-lookup-controller/index.js";

const components = [
    SksButton,
    SksDateYmdRange,
    SksImageUseImgUrl,
    SksTablePropTable,
    SksDictLabelTag,
    SksRightToolbar,
    SksTable,
    SksPagination,
    SksSelectSingleByLookupController,
    SksSelectMultipleByLookupService,
]


const install = function(Vue, opts = {}) {
    components.forEach(component => {
        Vue.component(component.name, component);
    });
    Vue.prototype.$SKS_PLUGIN_EL_ERP = {
        request: opts.request||request
    };
}

/* istanbul ignore if */
if (typeof window !== 'undefined' && window.Vue) {
    install(window.Vue);
}

export default {
    version: '2.15.3',
    install,
    SksButton,
    SksDateYmdRange,
    SksImageUseImgUrl,
    SksTablePropTable,
    SksDictLabelTag,
    SksRightToolbar,
    SksTable,
    SksPagination,
    SksSelectSingleByLookupController,
    SksSelectMultipleByLookupService,
}
