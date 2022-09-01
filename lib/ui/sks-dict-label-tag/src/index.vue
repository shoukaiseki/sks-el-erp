<template>
    <div :class="dictData.cssClass">{{dictData.dictLabel}}</div>
</template>

<script>
export default {
    name: "SksDictLabelTag",
    props:{
        dictData: {
            type: Object,
            default: ()=>{
                return {
                    dictLabel: undefined,
                    cssClass: undefined,
                }
            }
        },
    }

}
</script>

<style scoped>

</style>
