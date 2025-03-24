# 笔记

编译lib下面的js
```
npm run build:prod
```



### 备忘录

```
    "build:prod": "rimraf dist&&cross-env BABEL_ENV=utils babel lib --out-dir dist  --ignore node_modules --ignore src/index.js "
```
