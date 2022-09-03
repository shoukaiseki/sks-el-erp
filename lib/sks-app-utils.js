import {
    defaultSksParamColumnData,
    equalsObj,
    findRowInListFromAttrName, generateUUID,
    isNullOrUndefined,
    mergeFromObject, sksParamsPropConfigAvailableValueTypeOptions
} from "./core";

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


/**
 *
 * @param data
 *              //时间范围查询
 *              htmlType: `sksFilterParamDateRange`
 useTimeBetween: sksParamColumn({
                                htmlType: `sksFilterParamDateRange`,
                                //根据map中的key为基准
                                // prop: `nameLike`,
                                label: '用餐时间',
                    }),
 * @return {{}}
 */
export function sksParamColumn(data){
    return mergeFromObject({},defaultSksParamColumnData,data,{
            vueVirtualUUID: generateUUID(),
        })
}


/**
 * sksTableQueryFormEl
 *
 * map 形式的查询配置转为 list
 */
export function sksQueryConfigMapToList(sksQueryConfigMap){
    const sksQueryConfigList=[]
    for (let prop of Object.keys(sksQueryConfigMap)) {
        let item = sksParamColumn(sksQueryConfigMap[prop]);
        item.prop=prop
        // console.log("tmp",item)
        sksQueryConfigList.push(item)
    }
    return sksQueryConfigList
}

//列表可用配置项
export const availableSksWebListPropPropConfig={
    slot:{
        value: undefined,
        name: 'slot',
        description: '自定义渲染',
    },
    align:{
        value: 'center',
        name: 'align',
        description: '对齐方式',
        htmlType: 'select',
        htmlTypeOptions:[
            {
                dictValue: 'center',
                dictLabel: '居中'
            },
            {
                dictValue: 'left',
                dictLabel: '左对齐'
            },
            {
                dictValue: 'right',
                dictLabel: '右对齐'
            },

        ]
    },
    width:{
        value: undefined,
        name: 'width',
        description: '固定列宽',
    },
    minWidth:{
        value: undefined,
        name: 'minWidth',
        description: '最小列宽',
    },
    htmlType: {
        value: '',
        name: 'htmlType',
        description: '控件类型',
        htmlType: 'select',
        htmlTypeOptions:[
            {
                dictValue: '',
                dictLabel: '默认(字符)'
            },
            {
                dictValue: 'none',
                dictLabel: '自定义'
            },
            {
                dictValue: 'parseTimeYmd',
                dictLabel: '只显示年月日'
            },
            {
                dictValue: 'parseTimeMdHm',
                dictLabel: '只显示月日时分'
            },
            {
                dictValue: 'parseTimeYmdHm',
                dictLabel: '只显示年月日时分'
            },
            {
                dictValue: 'negateNumber',
                dictLabel: '数字取反'
            },
            {
                dictValue: 'absNumber',
                dictLabel: '数字绝对值'
            },
            {
                dictValue: 'dictFormat',
                dictLabel: '显示字典对应的值'
            },
            {
                dictValue: 'dictFormatObject',
                dictLabel: '根据字典对象显示带颜色的字典标签(数据处理需要返回字典对象)'
            },
            {
                dictValue: 'textSysUserId',
                dictLabel: '显示用户ID对应的姓名'
            },
            {
                dictValue: 'no0InfoYes1Danger',
                dictLabel: '加急[0否(灰色)1是(红色)]'
            },
            {
                dictValue: 'unFinish0WarningFinish1Success',
                dictLabel: '0未完结,1完结'
            },
            {
                dictValue: 'formatItemFeature',
                dictLabel: '物资属性'
            },
            {
                dictValue: 'elImageByImgUrl',
                dictLabel: '图片(单字段)'
            },


        ]
    },
    showOverflowTooltip:{
        value: defaultSksTableColumnData.showOverflowTooltip,
        name: 'showOverflowTooltip',
        description: '当内容过长被隐藏时显示 tooltip',
        htmlType: 'select',
        valueType: sksParamsPropConfigAvailableValueTypeOptions.boolean.dictValue,
        htmlTypeOptions:[
            {
                dictValue: true,
                dictLabel: '是'
            },
            {
                dictValue: false,
                dictLabel: '否'
            },
        ]
    },
    //字体颜色
    textColor:{
        value: defaultSksTableColumnData.textColor,
        name: 'textColor',
        description: '字体颜色',
        htmlType: 'select',
        valueType: sksParamsPropConfigAvailableValueTypeOptions.string.dictValue,
        htmlTypeOptions:[
            {
                dictValue: 'none',
                dictLabel: '默认颜色'
            },
            {
                dictValue: 'red',
                dictLabel: '红色'
            },
        ]
    },
}


//查询可用配置项
export const availableSksParamsPropConfig={
    slot:{
        value: undefined,
        name: 'slot',
        description: '自定义渲染',
    },
    labelWidth:{
        value: undefined,
        name: 'labelWidth',
        description: '标签宽度',
    },
    htmlType: {
        value: '',
        name: 'htmlType',
        description: '控件类型',
        htmlType: 'select',
        htmlTypeOptions:[
            {
                dictValue: '',
                dictLabel: '默认输入框'
            },
            {
                dictValue: 'none',
                dictLabel: '自定义'
            },
            {
                dictValue: 'input',
                dictLabel: '文本框'
            },
            // {
            //     dictValue: 'checkboxGroup',
            //     dictLabel: '多选框'
            // },
            {
                dictValue: 'checkbox',
                dictLabel: '勾选框'
            },
            {
                dictValue: 'sksFilterParamStrRangeYm',
                dictLabel: '日期范围(年月-字符串范围搜索)'
            },
            {
                dictValue: 'sksFilterParamDateRange',
                dictLabel: '时间范围(年月日)'
            },
            {
                dictValue: 'sksFilterParamDateRangeYmdhms',
                dictLabel: '时间范围(年月日时分秒)'
            },
            {
                dictValue: 'shopCategoryEquals',
                dictLabel: '商户分类下拉'
            },
            {
                dictValue: 'companySupperEquals',
                dictLabel: '供应商选择下拉'
            },
            {
                dictValue: 'sysUserIdEquals',
                dictLabel: '人员选择下拉'
            },
            {
                dictValue: 'sysUserIdEqualsZeroIsWaitAssign',
                dictLabel: '人员选择下拉(增加为0时待指派选项)'
            },
            {
                dictValue: 'itemEquals',
                dictLabel: '产品/原材料下拉'
            },
            {
                dictValue: 'unFinish0Finish1',
                dictLabel: '0未完结,1完结'
            },
            {
                dictValue: 'dictFormat',
                dictLabel: '显示字典对应的值'
            },
            {
                dictValue: 'dateFormatYmd',
                dictLabel: '日期格式化'
            },
        ],
    },
    min:{
        value: undefined,
        name: 'min',
        description: '最小值, htmlType=数字形式时有效',
        //如果为空则默认String
        valueType: sksParamsPropConfigAvailableValueTypeOptions.number.dictValue,
        valueTypeOptions:[sksParamsPropConfigAvailableValueTypeOptions.number],
    },
    defaultValue: {
        value: 'undefined',
        name: 'htmlType',
        description: '控件类型',
        htmlType: 'select',
        htmlTypeOptions:[
            {
                dictValue: 'undefined',
                dictLabel: 'undefined'
            },
            {
                dictValue: '',
                dictLabel: '空字符'
            },
            {
                dictValue: '0',
                dictLabel: '数字0'
            },
        ]
    },
    // dictName:{
    //     value: '',
    //     name: 'dictName',
    //     description: '字典名称(控件类型为显示字典值时有效)',
    // hide:()=>{
    // },
    // },
}

export function sksTableColumn(data){
    return mergeFromObject({},defaultSksTableColumnData,data)
}

//显示列表属性名称
export function formatWebListPropConfigDescription(name){
    let tmp=''
    switch (name){
        case 'visible':
            return '是否显示'
        case 'handleDictType':
            return '处理字典类型'
        case 'prop':
            return '属性名'
        case 'label':
            return '标题'
        case 'sksAppId':
            return '配置主键'
        case 'handleValProp':
            return '处理的原属性(为空则使用 prop)'
        case 'handleValType':
            return '数据处理类型'
        default:
            break
    }
    for (let key of Object.keys(availableSksWebListPropPropConfig)) {
        if (name == key) {
            return availableSksWebListPropPropConfig[key].description
        }
    }
    return tmp;
}
