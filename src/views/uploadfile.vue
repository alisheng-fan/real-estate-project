<script setup lang="ts">
import { ref, onMounted, watch, getCurrentInstance } from 'vue';
import { reqDeleteResMainFileInfo } from '@/store/api/public-api'
import { ElMessage, ElMessageBox } from 'element-plus';
import { emit } from 'process';

const props = defineProps({
    //上传参数
    uploadForm: {
        type: Object,
        default() {
            return null
        }
    },
    //已上传文件列表
    fileList: {
        type: Array,
        default() {
            return []
        }
    },
    //显示类型
    listtype: {
        type: String,
        default() {
            return null
        }
    },
    //是否禁用上传
    disabled: {
        type: Boolean,
        default() {
            return false
        }
    }
})

// 处理文件选择
const handleFileChange = (file, fileList) => {
    props.uploadForm.files = fileList.map(f => f.raw); // 保存所有文件
};

//删除文件前判断
async function beforeRemoveFile(UploadFile) {
    if (UploadFile.file_id) {
        const confirm = await ElMessageBox.confirm('是否删除该附件?', '提示',
            {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning',
                beforeClose: (action, MessageBoxState, done) => {
                    if (action == "confirm") {
                        return done();
                    } else if (action == "cancel") {
                        return done();
                    }
                }
            }
        ).then().catch(() => { });

        if (confirm === 'confirm') {
            let jsonData = {
                file_id: UploadFile.file_id
            };
            let res = await reqDeleteResMainFileInfo(jsonData);

            if (res.data.isSuccess == "ok") {
                return true;
                ElMessage({
                    message: '删除成功',
                    type: 'success',
                });
            } else {
                return false;
                ElMessage.error(res.data.errMessage);
            }
        } else {
            return false
        }
    }
}

const fileType = ref("jpg,jpeg,gif,bmp,png,tiff,tif,webp,svg,heif,heic,raw,psd");
//显示文件
const showFile = (UploadFile) => {
    if (!UploadFile.url) {
        return;
    }
    let filename = UploadFile.name;
    let suffix = filename.split('.')[1];
    if (fileType.value.indexOf(suffix) != -1) {
        showImageViewer.value = true;
    } else {
        window.open(UploadFile.url);
    }
}
const showImageViewer = ref(false);//预览隐藏与显示

//判断是否是图片
const isPic = (file) => {
    let ispic = false;
    let filename = file.name;
    let suffix = filename.split('.')[1];
    if (fileType.value.indexOf(suffix) != -1) {
        ispic = true;
    } else {
        ispic = false;
    }
    return ispic;
}
const upload_attach = ref(null);//文件上传组件ref，用于主动触发删除函数
</script>
<template>
    <div>
        <el-upload :file-list="props.fileList" action="#" :list-type="props.listtype" :on-change="handleFileChange"
            :multiple="true" :auto-upload="false" :before-remove="beforeRemoveFile" :on-preview="showFile"
            :disabled="props.disabled" ref="upload_attach" :class="[props.disabled ? 'hiddenUpload' : '']">
            <template #file="{ file }">
                <el-tooltip effect="dark" hide-after="0" :content="file.name" placement="top">
                    <template #content>
                        <div style="font-size: 16px;height:30px;line-height: 30px;">{{ file.name }}</div>
                    </template>
                    <div class="custom-file-item">
                        <el-image v-show="isPic(file)" class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
                        <div class="file-name">{{ file.name }}</div>
                        <el-icon style="height:100%;width:100%" size="40" v-show="!isPic(file)">
                            <Files />
                        </el-icon>
                        <span class="el-upload-list__item-actions">
                            <el-icon title="预览" style="cursor: pointer;" @click="showFile(file)" v-show="isPic(file)">
                                <ZoomIn />
                            </el-icon>
                            <el-icon title="下载" style="cursor: pointer;" @click="showFile(file)" v-show="!isPic(file)">
                                <Download />
                            </el-icon>
                            <el-icon title="删除" style="cursor: pointer;margin-left: 25px;"
                                @click="upload_attach.handleRemove(file)" v-if="!props.disabled">
                                <Delete />
                            </el-icon>
                        </span>
                    </div>
                </el-tooltip>
                <el-image-viewer ref="imageViewer" @close="showImageViewer = false" :url-list="[file.url]"
                    v-if="showImageViewer" />
            </template>
            <el-icon title="上传附件" v-if="props.listtype == 'picture-card' && !props.disabled">
                <Plus />
            </el-icon>
            <el-button v-else-if="props.listtype != 'picture-card && ' && !props.disabled"
                type="primary">上传附件</el-button>
        </el-upload>
    </div>
</template>
<style scoped lang="scss">
.custom-file-item {
    position: relative;
    width: 100%;
    height: 100%;
}

.file-name {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background: rgba(0, 0, 0, 0.7);
    /* 半透明黑色背景 */
    color: white;
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0 5px;
}

.el-upload-list__item-thumbnail {
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* 保持图片比例 */
}

.demo-image__error .image-slot {
    font-size: 30px;
}

.hiddenUpload {
    ::v-deep(.el-upload--picture-card) {
        display: none !important;
        /* 上传按钮隐藏 */
    }
}
</style>
