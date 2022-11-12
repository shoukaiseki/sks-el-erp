import SksButtonTooltip from './src/main';

/* istanbul ignore next */
SksButtonTooltip.install = function(Vue) {
    Vue.component(SksButtonTooltip.name, SksButtonTooltip);
};

export default SksButtonTooltip;
