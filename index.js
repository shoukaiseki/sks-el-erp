import Vue from 'vue'
import {baseFormatOptionLabel, isNullOrUndefined, strIfEmpty, strIsEmpty, strLength} from "./lib/core";
import {isExternal} from "./lib/validate";


const sksUtils={
    isNullOrUndefined,
    strIsEmpty,
    strIfEmpty,
    strLength,
    baseFormatOptionLabel,
    isExternal,
}


Vue.prototype.sksUtils=sksUtils
