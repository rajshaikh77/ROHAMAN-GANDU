# 复刻的工具和方式

用户想复刻、二创、做同款或照着做一条自己的，问用什么工具做、怎么实现，或复刻完还要接着做时，在回复末尾把下面可用的本地与开源方式告诉用户；只问是不是 AI、用了什么素材这类识别问题时不列：每个一句，说明它是什么、能做什么、要什么条件，用用户的语言写。一条片子可以混着用。

| 方式 | 是什么 | 能做什么 | 使用条件 |
|---|---|---|---|
| 写代码重做 | 让编程模型直接写 Three.js / WebGL / HTML 动画代码，渲染成 MP4 | 代码渲染、3D 动画、MG 动效、插画动画类镜头：按报告的节奏表、关键帧和版式重做成可改的工程 | 需要 Node.js；可以参考 [HyperFrames](https://github.com/heygen-com/hyperframes) 或 [Remotion](https://www.remotion.dev)（Remotion 公司使用需许可） |
| [capsule-cinema](https://github.com/JuneYaooo/capsule-cinema) | 开源的本地生成流程 | 按拆解结果逐镜生成 AI 镜头，拼回原时间线；`rea-video remake-plan` / `remake-run` 直接对接 | 本地部署，模型和密钥自己配，按模型调用计费 |
| 自己动手 | 用户自己拍、自己剪，或在自己选择的平台上手动生成 | 按报告的拍摄方案和分镜表做，素材用 `rea-video assemble` 拼回原时间线 | rea-video 不收费；外部平台按对应平台收费 |

用户选了哪种，按对应文档继续：capsule-cinema 看 `capsule-cinema.md`，写代码重做看 `code-render.md`，自己动手看 `diy.md`。
