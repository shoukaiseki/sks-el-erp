/**
 * 为空或为 null 返回true
 * @param val
 * @return {boolean}
 */
export function isNullOrUndefined(val){
    return val === null||val === undefined
}

/**
 * 字符串不为空
 * @param val
 * @return {boolean}
 */
export function strIsEmpty(val){
    return isNullOrUndefined(val)||val===''
}

export function strIfEmpty(obj, defaultValue=""){
    if(isNullOrUndefined(obj)){
        return defaultValue
    }
    return obj===''?defaultValue:obj
}

//字符串长度
export function strLength(str){
    if(strIsEmpty(str)){
        return 0
    }
    let tmp=str+''
    return tmp.length
}
