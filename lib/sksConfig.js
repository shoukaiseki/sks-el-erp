export function request(){
    let message = '未配置sks-plugin-el-erp 中的 request请求方法';
    console.error(message)
    return Promise.reject(new Error(message))
}


export const sksConfig={
    //是否有角色admin权限
    isAdmin: false,
    //是否有角色system权限
    isSystem: false,
    //管理模式
    isManageMode: false,
    //开发模式
    isDevelopMode: false,
}
