import SksDate from './src/main';

/* istanbul ignore next */
SksDate.install = function(Vue) {
    Vue.component(SksDate.name, SksDate);
};

export default SksDate;
