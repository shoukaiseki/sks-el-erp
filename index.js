import Vue from 'vue'
import {baseFormatOptionLabel, isNullOrUndefined, strIfEmpty, strIsEmpty, strLength} from "./lib/core";
import {isExternal} from "./lib/validate";
import {msgError, msgInfo, msgLoading, msgSuccess} from "./lib/modal";


const sksUtils={
    isNullOrUndefined,
    strIsEmpty,
    strIfEmpty,
    strLength,
    baseFormatOptionLabel,
    isExternal,
}

const sksModal={
    msgError,
    msgSuccess,
    msgLoading,
    msgInfo,
}

Vue.prototype.sksUtils=sksUtils
Vue.prototype.sksModal=sksModal

import SksButton from "./lib/ui/SksButton";
Vue.component('SksButton', SksButton)
