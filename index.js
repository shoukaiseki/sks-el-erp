import Vue from 'vue'
import {
    baseFormatOptionLabel, CHANGE_BIT_FLAG,
    clearFormValidate, formatOssUrl,
    isNullOrUndefined, mergeFromObject, safeGet, safeGetNullEmpty, safeGetStr,
    strIfEmpty,
    strIsEmpty,
    strLength
} from "./lib/core";
import {isExternal} from "./lib/validate";
import {msgError, msgInfo, msgLoading, msgSuccess} from "./lib/modal";
import {resetForm} from "./lib/ref";


const sksUtils={
    isNullOrUndefined,
    strIsEmpty,
    strIfEmpty,
    strLength,
    baseFormatOptionLabel,
    isExternal,
    safeGet,
    safeGetStr,
    safeGetNullEmpty,
    formatOssUrl,
    mergeFromObject,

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
