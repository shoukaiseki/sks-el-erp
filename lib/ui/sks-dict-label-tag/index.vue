<template>
    <div :class="dictData.cssClass">{{dictData.dictLabel}}</div>
</template>

<script>
export default {
    name: "sksDictLabelTag",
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
