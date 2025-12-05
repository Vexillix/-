// 图片字幕生成器 JavaScript

// DOM元素获取
const imageUpload = document.getElementById('image-upload');
const fileName = document.getElementById('file-name');
const subtitleHeight = document.getElementById('subtitle-height');
const fontSize = document.getElementById('font-size');
const fontColor = document.getElementById('font-color');
const fontColorValue = document.getElementById('font-color-value');
const outlineColor = document.getElementById('outline-color');
const outlineColorValue = document.getElementById('outline-color-value');
const fontFamily = document.getElementById('font-family');
const fontWeight = document.getElementById('font-weight');
const subtitleContent = document.getElementById('subtitle-content');
const generateBtn = document.getElementById('generate-btn');
const saveBtn = document.getElementById('save-btn');
const successMessage = document.getElementById('success-message');
const previewCanvas = document.getElementById('preview-canvas');
const ctx = previewCanvas.getContext('2d');

// 变量初始化
let uploadedImage = null;
let generatedImage = null;

// 颜色值显示更新
fontColor.addEventListener('input', () => {
    fontColorValue.textContent = fontColor.value;
    updatePreview();
});

outlineColor.addEventListener('input', () => {
    outlineColorValue.textContent = outlineColor.value;
    updatePreview();
});

// 图片上传处理
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        fileName.textContent = file.name;
        
        // 读取图片文件
        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedImage = new Image();
            uploadedImage.onload = () => {
                updatePreview();
            };
            uploadedImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// 字幕设置事件监听
subtitleHeight.addEventListener('input', updatePreview);
fontSize.addEventListener('input', updatePreview);
fontFamily.addEventListener('change', updatePreview);
fontWeight.addEventListener('change', updatePreview);
subtitleContent.addEventListener('input', updatePreview);

// 更新预览
function updatePreview() {
    if (!uploadedImage) return;
    
    // 设置Canvas尺寸
    previewCanvas.width = uploadedImage.width;
    previewCanvas.height = uploadedImage.height;
    
    // 绘制原始图片
    ctx.drawImage(uploadedImage, 0, 0);
    
    // 获取字幕设置
    const height = parseInt(subtitleHeight.value);
    const size = parseInt(fontSize.value);
    const color = fontColor.value;
    const outline = outlineColor.value;
    const family = fontFamily.value;
    const weight = fontWeight.value;
    const content = subtitleContent.value;
    
    // 绘制字幕
    drawSubtitle(content, height, size, color, outline, family, weight);
}

// 绘制字幕
function drawSubtitle(text, subtitleHeight, fontSize, fontColor, outlineColor, fontFamily, fontWeight) {
    if (!text.trim()) return;
    
    // 分割文本为多行
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return;
    
    // 计算每行的高度
    const lineHeight = subtitleHeight;
    
    // 设置字体样式
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // 计算每行文字的位置和背景
    const canvasWidth = previewCanvas.width;
    const canvasHeight = previewCanvas.height;
    
    // 从底部开始绘制每行文字
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const y = canvasHeight - (lines.length - i - 0.5) * lineHeight;
        
        // 绘制背景
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'; // 半透明黑色背景
        const textWidth = ctx.measureText(line).width;
        const padding = fontSize * 0.3;
        const backgroundWidth = textWidth + padding * 2;
        const backgroundHeight = fontSize + padding * 2;
        const backgroundX = (canvasWidth - backgroundWidth) / 2;
        const backgroundY = y - backgroundHeight / 2;
        
        ctx.fillRect(backgroundX, backgroundY, backgroundWidth, backgroundHeight);
        
        // 绘制文字轮廓
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 3;
        ctx.strokeText(line, canvasWidth / 2, y);
        
        // 绘制文字
        ctx.fillStyle = fontColor;
        ctx.fillText(line, canvasWidth / 2, y);
    }
}

// 生成图片
function generateImage() {
    if (!uploadedImage) {
        alert('请先上传图片！');
        return;
    }
    
    // 克隆Canvas以生成最终图片
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = previewCanvas.width;
    tempCanvas.height = previewCanvas.height;
    tempCtx.drawImage(previewCanvas, 0, 0);
    
    generatedImage = tempCanvas.toDataURL('image/png');
    
    // 显示成功消息
    successMessage.textContent = '字幕图片生成成功！';
    successMessage.classList.add('show');
    
    // 启用保存按钮
    saveBtn.disabled = false;
    
    // 3秒后隐藏成功消息
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
}

// 保存图片
function saveImage() {
    if (!generatedImage) return;
    
    // 创建下载链接
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = '字幕图片.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 生成按钮事件
generateBtn.addEventListener('click', generateImage);

// 保存按钮事件
saveBtn.addEventListener('click', saveImage);

// 初始化预览（显示默认文字效果）
function initPreview() {
    // 创建默认图片占位符
    const placeholderCanvas = document.createElement('canvas');
    const placeholderCtx = placeholderCanvas.getContext('2d');
    placeholderCanvas.width = 600;
    placeholderCanvas.height = 400;
    
    // 绘制灰色背景
    placeholderCtx.fillStyle = '#f0f0f0';
    placeholderCtx.fillRect(0, 0, 600, 400);
    
    // 绘制提示文字
    placeholderCtx.fillStyle = '#999';
    placeholderCtx.font = '24px 微软雅黑';
    placeholderCtx.textAlign = 'center';
    placeholderCtx.textBaseline = 'middle';
    placeholderCtx.fillText('请上传图片', 300, 200);
    
    // 设置为预览图片
    uploadedImage = new Image();
    uploadedImage.onload = () => {
        updatePreview();
    };
    uploadedImage.src = placeholderCanvas.toDataURL('image/png');
}

// 页面加载完成后初始化
window.addEventListener('load', initPreview);