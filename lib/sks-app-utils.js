import {equalsObj, findRowInListFromAttrName, isNullOrUndefined, mergeFromObject} from "./core";

export const defaultSksTableColumnData={
    //自定义插槽
    slot: undefined,
    //属性名
    prop: undefined,
    label: undefined,
    clearable: false,
    visible: true,
    minWidth: undefined,
    align: 'center',
    showOverflowTooltip: true,
    className: undefined,
    //不推荐使用
    filters: undefined,

    //页面类型
    //none: 自定义
    htmlType: '',
    //字体颜色
    textColor: 'none',
}

export function loadCacheSksAppPropConfigure({sksAppName}){
    let tmp=localStorage.getItem("sksAppPropConfigure-"+sksAppName)
    let sksAppPropConfigure
    if(isNullOrUndefined(tmp)) {
        sksAppPropConfigure={
            mainSksApp: undefined,
            queryParamsColumnList: [],
            tableColumnList: [],
        }
    }else{
        sksAppPropConfigure=JSON.parse(tmp);
    }
    return sksAppPropConfigure
}

export function loadCacheSksAppPropConfigureSetSksTable({sksAppName,sksTable}){
    let sksAppPropConfigure=loadCacheSksAppPropConfigure({sksAppName})
    sksTable.queryParamsColumnList=sksAppPropConfigure.queryParamsColumnList
    sksTable.tableColumnList=sksAppPropConfigure.tableColumnList
    sksTable.mainSksApp=sksAppPropConfigure.mainSksApp
}

export function autoSaveCacheSksAppPropConfigureAndSetSksTable({sksAppName,sksTable,resData}){
    let sksAppPropConfigure=loadCacheSksAppPropConfigure({sksAppName})
    const tmp={
        mainSksApp: resData.mainSksApp,
        queryParamsColumnList: resData.queryParamsColumnList,
        tableColumnList: resData.tableColumnList,
    }
    if (!equalsObj(tmp, sksAppPropConfigure)) {
        localStorage.setItem("sksAppPropConfigure-"+sksAppName,JSON.stringify(tmp))
        sksTable.queryParamsColumnList=tmp.queryParamsColumnList
        sksTable.tableColumnList=tmp.tableColumnList
        sksTable.mainSksApp=tmp.mainSksApp
    }
}

export function renderTable(mainTable){
    //table 用于触发重新渲染table
    mainTable.showTable=false
    setTimeout(()=>{
        mainTable.showTable=true
    },100)
}

/**
 * 根据列表标签页 重置列表查询的查询参数
 * @param mainTable
 */
export function resetMainTableQueryParamsByTabsFilterValue(mainTable){
    if(mainTable.tabsFilterOptionList&&!isNullOrUndefined(mainTable.tabsFilterValue)){
        let row = findRowInListFromAttrName(mainTable.tabsFilterOptionList,'dictValue',mainTable.tabsFilterValue)
        mergeFromObject(mainTable.queryParams.sksParams,mainTable.tabsSksParamsDefaultSetting,row?.sksParams)
        mainTable.queryParams.mybatisRestrictionName=row?.mybatisRestrictionName
        mainTable.queryParams.virtualOrderByFilterList=mainTable.tabsSksOrderByDefaultSetting
        console.log('handleChangeTabsFilterValueChange.row',row)
        if (row?.virtualOrderByFilterList) {
            mainTable.queryParams.virtualOrderByFilterList=row?.virtualOrderByFilterList
        }
    }
}
export function rowStyleElTable(params){
    const {row,rowIndex}=params
    return rowStyle(params)
}

/**
 * table中根据新增/修改/删除 变色
 * @param row
 * @param rowIndex
 * @return {{}}
 */
export function rowStyle({ row, rowIndex }) {
    let styleJson = {}
    //优先判断删除
    if (row.virtualChangeBitFlag & 4) {
        styleJson = {
            'text-decoration': 'line-through',
            'margin-top': '61px',
            'background-color': '#FFE4B5',
        }
        return styleJson
    }

    if (row.virtualChangeBitFlag & 1) {
        styleJson = {
            'background-color': '#D1EEEE',
        }
    } else if (row.virtualChangeBitFlag & 2) {
        styleJson = {
            'background-color': '#C5C1AA',
        }
    } else {
        styleJson = {}
    }
    // console.log("row=",row)
    // console.log("virtualChangeBitFlag=",row.virtualChangeBitFlag)
    // console.log("styleJson=",styleJson)
    // 返回对象
    return styleJson
}
