import SksCacheTable from './src/main';

/* istanbul ignore next */
SksCacheTable.install = function(Vue) {
    Vue.component(SksCacheTable.name, SksCacheTable);
};

export default SksCacheTable;
