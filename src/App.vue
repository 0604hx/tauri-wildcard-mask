<template>
    <n-layout class="w-full h-full" position="absolute">
        <n-layout-header class="p10">
            <n-space>
                <n-input :size placeholder="请输入IP地址">
                    <template #prefix><n-tag :bordered type="primary">IP地址</n-tag></template>
                </n-input>
                <n-input :size placeholder="请输入通配符掩码">
                    <template #prefix><n-tag :bordered type="primary">通配符掩码</n-tag></template>
                </n-input>
                <n-button :size type="primary" @click="calc">计算</n-button>
                <n-button :size type="primary" @click="toNote">发送到记事本</n-button>
            </n-space>
        </n-layout-header>
        <n-layout-content position="absolute" content-class="p10" :style="{ top: 'var(--header-height)', bottom: 'var(--footer-height)' }">
            <n-card title="匹配以下IP地址" class="h-full">
            </n-card>
        </n-layout-content>
        <n-layout-footer position="absolute" style="height:var(--footer-height); padding: 10px;text-align: center;">
            <Footer />
        </n-layout-footer>
    </n-layout>
</template>

<script setup>
    import { useMessage } from 'naive-ui'

    import Footer from "@W/footer.vue"

    const message = useMessage()
    const bordered  = false
    const size      = "large"

    const bean = reactive({ ip:undefined, mask:undefined })

    const calc = ()=>{
        if(!bean.ip || !bean.mask)
            return message.warning(`IP及通配符掩码必须填写`)
    }

    const toNote = ()=>{

    }
</script>
