import { createApp, h, render } from "vue"
import dayjs from "dayjs"

import "./index.css"
import App from './App.vue'

import { NConfigProvider, NMessageProvider, NDialogProvider, zhCN } from "naive-ui"

const appWrapper = {
    render(){
        return h(
            NConfigProvider,
            { locale:zhCN, themeOverrides:{ } }, // common:{ primaryColor:"#7851A9"}
            ()=>h(NDialogProvider, ()=>h(NMessageProvider, { duration: 6000, max:5 }, ()=> h(App)))
        )
    }
}

const app = createApp(appWrapper)


app.config.globalProperties.filesize = window.filesize = (mem, fixed=0, split="")=>{
    if(!mem)    return ""

    var G = 0
    var M = 0
    var KB = 0
    mem >= (1 << 30) && (G = (mem / (1 << 30)).toFixed(fixed))
    mem >= (1 << 20) && (mem < (1 << 30)) && (M = (mem / (1 << 20)).toFixed(fixed))
    mem >= (1 << 10) && (mem < (1 << 20)) && (KB = (mem / (1 << 10)).toFixed(fixed))
    return G > 0
        ? G + split + 'GB'
        : M > 0
            ? M + split + 'MB'
            : KB > 0
                ? KB + split + 'KB'
                : mem + split + 'B'
}
app.config.globalProperties.datetime = window.datetime = (d=new Date(), format="YYYY-MM-DD HH:mm:ss")=>dayjs(d).format(format)

app.mount("#root")

console.debug(
    `%c欢迎使用 · ${APP_TITLE} · 版本=${_VERSION_}`,
    "background:#722ED1;color:white;padding:2px 6px; font-size:14px;font-family:微软雅黑"
)
