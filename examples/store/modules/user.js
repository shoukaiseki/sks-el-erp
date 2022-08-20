
const TokenKey = 'Admin-Token'

export function getToken() {
  return Cookies.get(TokenKey)
}

const user = {
  state: {
    token: getToken(),
    name: '',
    avatar: '',
    roles: [],
    permissions: []
  },

  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
    }
  },

  actions: {

    // 获取用户信息
    GetInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        const avatar =  require("/examples/assets/images/profile.jpg");
        let res={
          roles: ["admin"],
          permissions: ["*:*:*"],
          user:{
            userId: 1,
            userName: "admin",
            nickName: "哈喽"
          }
        }
        commit('SET_ROLES', res.roles)
        commit('SET_PERMISSIONS', res.permissions)
        commit('SET_NAME', res.user.userName)
        commit('SET_AVATAR', avatar)
        resolve(res)
      })
    },
  }
}

export default user
