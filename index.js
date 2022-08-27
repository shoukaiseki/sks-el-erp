import Vue from 'vue'
import {
    baseFormatOptionLabel,
    clearFormValidate, formatOssUrl,
    isNullOrUndefined, safeGet, safeGetNullEmpty, safeGetStr,
    strIfEmpty,
    strIsEmpty,
    strLength
} from "./lib/core";
import {isExternal} from "./lib/validate";
import {msgError, msgInfo, msgLoading, msgSuccess} from "./lib/modal";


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
}

const sksModal={
    msgError,
    msgSuccess,
    msgLoading,
    msgInfo,
}

Vue.prototype.clearFormValidate=clearFormValidate
Vue.prototype.sksUtils=sksUtils
Vue.prototype.sksModal=sksModal

import SksButton from "./lib/ui/SksButton";
Vue.component('SksButton', SksButton)
import SksDateYmdRange from "./lib/ui/SksDateYmdRange";
Vue.component('SksDateYmdRange', SksDateYmdRange)
