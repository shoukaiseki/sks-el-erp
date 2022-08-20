import Vue from 'vue'
import {isNullOrUndefined, strIfEmpty, strIsEmpty, strLength} from "./lib/core";


const sksUtils={
    isNullOrUndefined,
    strIsEmpty,
    strIfEmpty,
    strLength,
    baseFormatOptionLabel
}


Vue.prototype.sksUtils=sksUtils
