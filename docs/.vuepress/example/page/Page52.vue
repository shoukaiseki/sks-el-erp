<!-- 周期配置主页列表 -->
<!-- cycleConfPage -->
<template>
    <div class="app-container"
         v-loading.fullscreen.lock="allLoading"
         element-loading-text="拼命处理中,请耐心等待"
         element-loading-spinner="el-icon-loading"
         element-loading-background="rgba(0, 0, 0, 0.8)"
    >

        <SksTable :mainTable="mainTable" @refresh="getMainList">
            <template slot="default">
            </template>

        </SksTable>
    </div>
</template>

<script>
import 'element-ui/lib/theme-chalk/index.css';

import {sksPageMixin} from "/lib/sks-page";
import {sksMockPageMixin} from "/lib/sks-mock";
import {DICT_DATA_CSS_CLASS} from "../../../../lib/core";
export default {
    name: "Page52",
    mixins: [
        sksMockPageMixin,
        sksPageMixin,
    ],
    components: {
    },
    data() {
        return {
        };
    },
    methods: {
        initMockParam(){
            return {
                'list|100':[{
                    personId: '@id',
                    description: '@cname',
                    'age|-30-30': 23,
                    'job|1': ['前端工程师', '后端工程师', 'UI工程师', '需求工程师'],
                    remark: '@ctitle(2,4)',
                    'imgUrl|1': [
                        'https://www.baidu.com/img/flexible/logo/pc/result.png',
                        'https://talk.gitee.com/search/resources/images/logo.svg',
                        'https://guanjia.qq.com/assets/images/v15/logo.png',
                    ],
                    'status|0-1':1,
                    'dictObject|1':[
                        {dictValue: 1,dictLabel: '默认(无class)',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextColorGreen},
                        {dictValue: 2,dictLabel: '字体红色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.DEFAULT},
                        {dictValue: 3,dictLabel: '字体绿色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextColorRed},
                        {dictValue: 4,dictLabel: '蓝色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextTagPrimary},
                        {dictValue: 5,dictLabel: '绿色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextTagSuccess},
                        {dictValue: 6,dictLabel: '红色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextTagDanger},
                        {dictValue: 7,dictLabel: '黄色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextTagWarning},
                        {dictValue: 8,dictLabel: '灰色',cssClass:this.sksUtils.DICT_DATA_CSS_CLASS.dictTextTagInfo},
                    ]
                }],
                total: 100,
            }
        },
        initMainTableParam(){
            return {
                //业务名称,通常用业务表名
                ownerName: `person`,
                uniqueId: 'personId',

                //应用名称,根据改名称查询列配置信息
                sksAppName: 'page52',

                //使用 tableColumnList 渲染
                tableColumnListEnable: true,
                //表列 会根据 sksAppName 自动查询后台配置
                tableColumnList:
                    this.sksUtils.newTableColumnList([
                        {
                            prop:'personId',
                            label: '人员ID',
                        },
                        {
                            prop:'description',
                            label: '描述',
                        },
                        {
                            prop:'age',
                            label: '年龄',
                        },
                        {
                            prop:'imgUrl',
                            label: '图片链接',
                        },
                        {
                            prop:'imgUrl',
                            label: '图片链接[htmlType=elImageByImgUrl]',
                            htmlType: 'elImageByImgUrl',
                        },
                        {
                            prop:'status',
                            label: 'status',
                        },
                        {
                            prop:'status',
                            label: 'status0未终结1已终结[htmlType=unFinish0WarningFinish1Success]',
                            htmlType: 'unFinish0WarningFinish1Success',
                        },
                        {
                            prop:'status',
                            label: 'status0否1是[htmlType=no0InfoYes1Danger]',
                            htmlType: 'no0InfoYes1Danger',
                        },
                        {
                            prop:'dictObject',
                            label: '字典对象[htmlType=dictFormatObject]',
                            htmlType: 'dictFormatObject',
                        },


                    ]),

                queryParamsColumnListEnable: false,
                //搜索字段 会根据 sksAppName 自动查询后台配置
                queryParamsColumnList: [],

                //通过 appName 查找显示列表配置信息
                sksAppNameToJumpEditSksAppConfig: true,

            }
        },
        getMainList(){
            let queryParams = this.mainTable.queryParams;

            this.sksUtils.resetSksTableBefore(this.mainTable)


            //模拟数据进行分页展示
            let mockPage = this.mockPagingList(queryParams);
            console.log("mockPage.queryParams.pageNum pageSize",queryParams.pageNum,queryParams.pageSize)
            console.log("mockPage",mockPage)
            let saRes={
                data:  mockPage,
            }

            this.sksUtils.setSksTableDataByPage(this.mainTable,saRes.data)

        },
        rowClickMainTable(row){
            this.mainTable.currentRow=row
            this.$emit('rowClickAfter',row)
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
            this.mainTable.selection=selection
            this.mainTable.ids = selection.map(item => item[this.mainTable.uniqueId]);
            this.mainTable.single = selection.length != 1;
            this.mainTable.multiple = !selection.length;
            this.$emit('selectionChangeAfter',selection)
        },
    },
};
</script>

<style>
/*//高亮点击的行*/
.el-table__body tr.current-row>td {
//background: rgb(77, 195, 255, 0.5) !important;
    background-color: #DCDCDC !important;
    color: #000000;
}
/*//鼠标滑过时高亮行*/
.el-table__body tr:hover>td{
//background: rgb(77, 195, 255, 0.2);
    background-color: #d7dcdc !important;
//background: none;
}

.el-table__header-wrapper>table {
    border-collapse: collapse;
    /* margin: 1rem 0; */
    margin: 0px;
    display: block;
    overflow-x: auto;
}

.el-table__body-wrapper>table {
    border-collapse: collapse;
    /* margin: 1rem 0; */
    margin: 0px;
    display: block;
    overflow-x: auto;
}
</style>
