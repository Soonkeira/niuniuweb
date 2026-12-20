# 小唯开场素材目录

请把两份素材放在此目录，文件名必须完全一致：

- `xiaowei-camera-sign.mp4`：镜头签动作视频。
- `xiaowei-portrait.webp`：小唯圣诞造型照片。

## 视频兼容性

浏览器对 HEVC/H.265 MP4 的支持不一致。当前会话提供的原始视频编码为 HEVC，建议先转为 H.264 + AAC，再命名为 `xiaowei-camera-sign.mp4`：

```bash
ffmpeg -i "原始镜头签视频.mp4" -vf "scale='min(1280,iw)':-2" -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart xiaowei-camera-sign.mp4
```

转码后确认文件可在 Chrome、Edge 和 Safari 播放，再上传到本目录。

页面会按固定路径加载素材，缺少视频时会显示封面并允许跳过；素材未补齐前不要合并 PR。
