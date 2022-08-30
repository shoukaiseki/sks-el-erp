import Vue from 'vue'
import {
    addShowAllToFirst,
    baseFormatOptionLabel,
    CHANGE_BIT_FLAG,
    clearFormValidate,
    dictValueTypeToInteger, equalsObj,
    findRowIndexInListFromAttrName,
    formatOssUrl, ifNull,
    isInArray,
    isInvalid,
    isNullOrUndefined,
    mergeFromObject,
    resetSksTableBefore,
    safeGet,
    safeGetNullEmpty,
    safeGetStr,
    setSksTableDataByPage,
    strIfEmpty,
    strIsEmpty,
    strLength
} from "./lib/core";
import {isExternal} from "./lib/validate";
import {msgError, msgInfo, msgLoading, msgSuccess} from "./lib/modal";
import {resetForm} from "./lib/ref";


const sksUtils={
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

    //sksTable
    resetSksTableBefore,
    setSksTableDataByPage,

    //modal
    msgError,
    msgSuccess,
    msgLoading,
    msgInfo,



    //constants
    CHANGE_BIT_FLAG,
}


Vue.prototype.clearFormValidate=clearFormValidate
//ref
Vue.prototype.resetForm=resetForm
Vue.prototype.sksUtils=sksUtils


import SksButton from "./lib/ui/SksButton";
Vue.component('SksButton', SksButton)
import SksDateYmdRange from "./lib/ui/SksDateYmdRange";
Vue.component('SksDateYmdRange', SksDateYmdRange)
