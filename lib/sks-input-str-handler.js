// 处理input的输入字符


import {isNullOrUndefined, strIsEmpty} from "./core";

/**
 * form 中属性名为 propName 的值转换为 大写
 * @param form
 * @param propName
 */
export function strToUpperCaseByForm(form, propName){
    if(isNullOrUndefined(form)||isNullOrUndefined(propName)){
       return
    }
    let str=form[propName]
    if (strIsEmpty(str)) {
       return
    }
    form[propName]=str.toUpperCase()
}

/**
 * form 中属性名为 propName 的值转换为 小写
 * @param form
 * @param propName
 */
export function strToLowerCaseByForm(form, propName){
    if(isNullOrUndefined(form)||isNullOrUndefined(propName)){
        return
    }
    let str=form[propName]
    if (strIsEmpty(str)) {
        return
    }
    form[propName]=str.toLowerCase()
}
