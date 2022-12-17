/**
 { required: false,  message: "只能输入数字" , validator: isNumberInRuleValidate , trigger: "blur"}
 */


import {hasValidDocument, hasValidTableRow, isNullOrUndefined, strIsEmpty} from "./core";

/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUsername(str) {
  const valid_map = ['admin', 'editor']
  return valid_map.indexOf(str.trim()) >= 0
}

/**
 * @param {string} url
 * @returns {Boolean}
 */
export function validURL(url) {
  const reg = /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  return reg.test(url)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validLowerCase(str) {
  const reg = /^[a-z]+$/
  return reg.test(str)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUpperCase(str) {
  const reg = /^[A-Z]+$/
  return reg.test(str)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validAlphabets(str) {
  const reg = /^[A-Za-z]+$/
  return reg.test(str)
}

/**
 * @param {string} email
 * @returns {Boolean}
 */
export function validEmail(email) {
  const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return reg.test(email)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function isString(str) {
  if (typeof str === 'string' || str instanceof String) {
    return true
  }
  return false
}

/**
 * @param {Array} arg
 * @returns {Boolean}
 */
export function isArray(arg) {
  if (typeof Array.isArray === 'undefined') {
    return Object.prototype.toString.call(arg) === '[object Array]'
  }
  return Array.isArray(arg)
}


/**
 * rule验证,是否为数字
 * @param rule
 * @param value
 * @param callback
 */
export function isNumberInRuleValidate(rule, value, callback) {
    if(value == undefined||value == ''){
        if(rule&&rule.required){
            callback(new Error(rule.message||'必填属性'))
            return;
        }
        callback()
        return
    }
    let reg = /^-?\d+(\.?[0-9]+)?$/;
    if(reg.test(value)){
        callback()
    }else{
        callback(new Error(rule.message||'只能输入数字'))
    }
}

/**
 * rule验证,是否为整数
 * @param rule
 * @param value
 * @param callback
 */
export function isIntegerInRuleValidate(rule, value, callback) {
    if(value == undefined||value == ''){
        if(rule&&rule.required){
            callback(new Error(rule.message||'必填属性'))
            return;
        }
        callback()
        return
    }
    let reg = /^-?\d+?$/;
    if(reg.test(value)){
        callback()
    }else{
        callback(new Error(rule.message||'只能输入整数'))
    }
}

/**
 { required: true,trigger: "change" ,validator: isPositiveIntegerInRuleValidate},
 * rule验证,是否为正整数
 * @param rule
 * @param value
 * @param callback
 */
export function isPositiveIntegerInRuleValidate(rule, value, callback) {
    if(value == undefined||value === ''){
        if(rule&&rule.required){
            callback(new Error(rule.message||'必填属性'))
            return;
        }
        callback()
        return
    }
    let reg = /^\d+?$/;
    if(reg.test(value)){
        callback()
    }else{
        callback(new Error(rule.message||'只能输入正整数,不能为负数'))
    }
}

/**
 { required: true,trigger: "change" ,validator: isPositiveIntegerAndNotZeroInRuleValidate},
 * rule验证,是否为正整数,而且不为0
 * @param rule
 * @param value
 * @param callback
 */
export function isPositiveIntegerAndNotZeroInRuleValidate(rule, value, callback) {
    if(value == undefined||value === ''){
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    let reg = /^\d+?$/;
    if(reg.test(value)){
        if(value!=0){
            callback()
            return
        }
    }
    callback(new Error(rule.message||'只能输入正整数,而且必须大于0'))
}

//只能大于0的数字,可以为小数
export function numberOnlyGreaterThanZero(rule, value, callback){
    if(value == undefined||value === ''){
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    let tmp = Number(value);
    if(isNaN(tmp)){
        callback(new Error(rule.message||'只能输入数字'))
    }
    if(tmp>0){
        callback()
        return
    }
    callback(new Error(rule.message||'只能输入大于0的数字'))
}


//不能为小于0的数字
export function numberCanNotLessZero(rule, value, callback){
    if(value == undefined||value === ''){
        // console.log("numberCanNotLessZero",rule,rule.required)
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空.'))
            return;
        }
        callback()
        return
    }
    let tmp = Number(value);
    if(isNaN(tmp)){
        callback(new Error('只能输入数字'))
    }
    if(tmp>=0){
        callback()
        return
    }
    callback(new Error('不能为负数'))
}


//不能为等与0的数字,可以为小数
export function numberNotNullAndNotZero(rule, value, callback){
    if(value == undefined||value === ''){
        // console.log("value == undefined||value === ''",value == undefined||value === '')
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    let tmp = Number(value);
    if(isNaN(tmp)){
        callback(new Error('只能输入数字'))
    }
    if(tmp>0||tmp<0){
        callback()
        return
    }
    callback(new Error('不能为0'))
}

/**
 * 数组元素不能为空
 * @param rule
 * @param value
 * @param callback
 virtualDocumentList:[
 { required: true,trigger: "change" ,validator: arrayNotEmpty},
 ],
 */
export function arrayNotEmpty(rule, value, callback){
    if(isNullOrUndefined(value)||value.length === 0){
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    callback()
}


/**
 * 数组元素不能为空
 * @param rule
 * @param value
 * @param callback
 virtualDocumentList:[
 { required: true,message: "不能为空",trigger: "change" ,validator: documentListNotEmpty},
 ],
 */
export function documentListNotEmpty(rule, value, callback){
    if(!hasValidDocument(value)){
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    callback()
}

/**
 * 数组元素不能存在无效行
 * @param rule
 * @param value
 * @param callback
 purchaseOrderBomList:[
 { required: true,message: "不能为空",trigger: "change" ,validator: autumnTableListNotEmpty},
 ],
 */
export function sksTableListNotEmpty(rule, value, callback){
    if(!hasValidTableRow(value)){
        if(rule&&rule.required){
            callback(new Error(rule.message||'不能为空'))
            return;
        }
        callback()
        return
    }
    callback()
}

/**
 * 限制大写字母和数字0-9
 * @param rule
 * @param value
 * @param callback
 */
export function strRegAZ09(rule, value, callback){
    if (strIsEmpty(value)) {
        callback()
        return
    }
    let reg = /^[A-Z0-9]+$/;
    if(!reg.test(value)){
        callback(new Error(rule.message||'只能输入英文大写和数字'))
        return
    }
    callback()
    return
}

/**
 * 限制大写小写字母和数字0-9
 * @param rule
 * @param value
 * @param callback
 */
export function strRegAZaz09(rule, value, callback){
    if (strIsEmpty(value)) {
        callback()
        return
    }
    let reg = /^[A-Za-z0-9]+$/;
    if(!reg.test(value)){
        callback(new Error(rule.message||'只能输入英文字母和数字'))
        return
    }
    callback()
    return
}

/**
 * 限制大写小写字母和数字0-9和中横杠
 * @param rule
 * @param value
 * @param callback
 */
export function strRegAZaz09AndMiddleCrossbar(rule, value, callback){
    if (strIsEmpty(value)) {
        callback()
        return
    }
    let reg = /^[A-Za-z0-9-]+$/;
    if(!reg.test(value)){
        callback(new Error(rule.message||'只能输入英文,数字和横杠(-)'))
        return
    }
    callback()
    return
}

/**
 * 限制大写字母和数字0-9和中横杠
 * @param rule
 * @param value
 * @param callback
 */
export function strRegAZ09AndMiddleCrossbar(rule, value, callback){
    if (strIsEmpty(value)) {
        callback()
        return
    }
    let reg = /^[A-Za-z0-9-]+$/;
    if(!reg.test(value)){
        callback(new Error(rule.message||'只能输入英文,数字和横杠(-)'))
        return
    }
    callback()
    return
}
