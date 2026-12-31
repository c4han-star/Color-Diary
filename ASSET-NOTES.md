# Color Diary Studio

## 本地预览

单文件版 Color-Diary-Studio.html 可直接用浏览器打开。在首页选择 make a cover 或 vision board。点击编辑器左上角的标志返回首页，切换工具时会保留本页的编辑内容。进入愿景板后，从 Layouts 切换剪贴簿（22 张）、撕纸笔记（18 张）、杂志剪报（35 张）、明信片（7 张）、胶片（12 张）或空白画布。用 Photos 批量填入样片位置，或选中一张照片后点 Replace photo 单独替换。拖入文件可自由添加。模板默认按版位居中裁切，手机壁纸预留了顶部时钟区域，点击 Whole photo 可以恢复完整照片。

封面和愿景板的编辑内容只留在当前标签页，关闭前请导出图片。贴纸面板可一次导入多张贴纸，透明 PNG 会保留透明区域。背景面板可上传自己的图片，居中铺满并跟随尺寸和版式变化。两者均支持撤销。首次使用抠图会下载原项目使用的本地处理模型，字体、图片取色和视频导出也可能需要联网。

明信片是一封未来的来信。胶片中间的三张底片可以单独替换。冲印单、撕纸与杂志剪字都是可编辑的文字样式。剪贴簿中人物与餐盘样片的剪影是按原图轮廓预设的，换入个人照片后显示为常规照片，可再用抠图工具处理。

封面默认使用原版 Courier Prime 排版，标题下方为短横线和日期。其他字体可手动选择。首页只保留原有的手写箭头与文案。初次进入封面、愿景板和日记时，手写箭头会指向操作位置。点击左上角的 Color Diary 标志可返回首页。点问号可以重看，按 Esc 或直接操作可关闭。

## 手账版源码

解压后在这个目录运行静态服务器，打开 index.html。colorwalk.html 是兼容旧链接的同一入口。源码版沿用原来的 React、Babel 和 CDN 加载方式。独立 HTML 已经内嵌 React、页面代码、图片和手账字体，直接用浏览器打开即可。

首页的时间和问候跟随设备本地时钟，切回页面时立即刷新。晚上 10 点到次日早上 5 点前显示深夜问候。手机竖屏的信封宽度最多约为屏宽的 82%，高度不足时会进一步缩小。信封两侧的手写文案和对应票根都能点按，分别进入封面和愿景板。文案中的年份和新建愿景板的默认年份一致，每年 10 月开始显示下一年。首页可以拖动方格纸、用滚轮或双指缩放，点左下角百分比回到中心。点蓝色日记本或旁边的「翻翻以前的」进入日记，点击日期写日记或加入一张照片，「按日期看」和「全部记录」展示同一个月的同一批日记，前者按天汇总，后者逐篇展开。点「年度愿景册」切换到按年整理的愿景板，点年份可以跳转，已有图片也能直接上传。保存图片时，日记会自动收录一份静态副本，长边不超过 2048 像素。视频封面仅存静帧。同日可以有多篇日记，点击缩略图可逐一补写内容。愿景册按作品年份收录愿景板，点击作品可更改归档年份，不会改动画面。新作品按保存时设备日期归档。以前下载的文件可手动添加。示例页只用于预览。保存的日记存于当前浏览器的 IndexedDB，无法打开时尝试本地存储。清除站点数据、更换浏览器或本地文件路径可能导致记录不可用。重要页面建议用保存图片留存。首次进入首页、封面、愿景板、日记时，各有一张三条操作提示的纸条。点右上角问号可随时重看，点外部或按 Esc 收起。「关于」里可独立关闭声音与振动。振动需要设备与浏览器支持。assets/JournalPen.woff 提供英文手写字形及常用中文标题，assets/Postmark.woff 用于日期。其他中文字符会使用网页中文字体或设备字体。

## 素材来源

- assets/letter.webp、assets/diary-books.webp、assets/contact.webp、assets/roll-daily.webp、assets/roll-away.webp、assets/roll-studio.webp 和 assets/bg-meadow.webp 为预先生成的图片。页面运行时不调用生成服务。
- assets/pin-*.webp 为从用户指定的 [Pinterest 收藏](https://pin.it/3gUQaHgnO) 中的五张素材图单独裁切、去除白底的 26 件实物。它们供设计预览，未核实各原作者的公开分发许可。上线前请取得许可或用自有素材替换。
- 下表按参考图片文件名记录素材对应关系。素材名称省略 pin- 和 .webp。

| 参考图 | 素材 |
| --- | --- |
| 30212d95dcc467a5.jpg | ruby, peg, cherryclip, rose, thumbtack, blush |
| 397e019d78c66679.jpg | bow, lost, skyclip, twist, cloverclip |
| 5200197642a7b84c.jpg | silver, lock, chrome |
| 7b56d2499b09343f.jpg | lemon, denim, dotroll, tartan, wine, matcha, lime |
| e0e0c535f5bd3c9a.jpg | binderink, nickel, poolclip, spotclip, espresso |

首页剪报字标是信封图的一部分。工具图标为手工编写的 SVG，手绘风格参考 [Sam 的 Journal Recap](https://x.com/samdape/status/2136481137056690647)。原有的 assets/logo.webp 不变。

首页新增的描边星星、花朵和光标使用自绘 SVG，随桌面缩放。首页日记本保留俯视构图，以粉色封皮、剪报字、唇印和手绘涂鸦重新设计。assets/Finnick.webp 是根据 Finnick 提供的头像制作的透明白边贴纸，供「关于」和愿景板的贴纸面板共用。两张图片均预先生成，所有界面在浏览器本地运行。

愿景板新增的 24 枚 assets/scrap-*.webp 参考用户提供的布贴、剪报和星星素材，用图像模型预先生成，分为星星、手账与剪报三组。各贴纸为独立透明素材，格纹相框可叠放于照片上。应用在本地加载，无需调用生成服务。

支持弹窗的 assets/Finnick-coffee.webp 以 Finnick 的蓝帽头像为参考，预先生成举咖啡杯的透明贴纸。收款码沿用原图。

夹子分类的 16 枚 assets/clip-*.webp 参考用户提供的文具图，由图像模型预先生成并单独保存为透明贴纸。原有票夹、回形针和图钉沿用各自的素材文件和标识。

## Keep Rich · Kris Jenner

- assets/offer-kris.webp is a replaceable fan collage sample from [哲风壁纸](https://haowallpaper.com/homeViewLook/18805087148625280). The original photo belongs to its respective rights holder. No endorsement or commercial license is implied. Clear rights or substitute a licensed portrait before public distribution.
- assets/bg-offer.webp is a generated interpretation of the Beijing skyline. The nine Lucky stickers are individually packaged transparent cutouts from an original generated stationery sheet.
- assets/roll-cash.webp and assets/roll-lucky.webp are two generated 3×3 editorial photo sheets. Their fictional currency details are illustrative. This layout uses 17 photos from those sheets, plus the skyline and the portrait.

## Kris 2027
The new sticker collection (fortune-*.webp) and bg-bliss.webp are original generated materials. The editable portrait reuses the same third-party image through a non-destructive clipping mask. The original Kris · Rich layout remains available.

## Kris · Zine
The zine background and four paper objects are generated collage imagery. Tower and currency fan are part of the paper. The existing third-party sample portrait is rendered through an editable newsprint mask.

## Torn notes
The jot-* papers, handwriting samples, and scrapbook ephemera are generated assets. Language-specific handwriting is used for the original note. User changes are typeset on the same stock. Stamps and photo strips are illustrations.

## Pinboard and 35 mm
Cork texture, pennant, denim pocket, kitten, heart badge, olive leaf light study, summer contact print and harbor scene were generated for this project. Calendar, ticket, and darkroom frame text are drawn by the editor. The clock overlay is preview-only.

## Cover example
assets/waterfront.webp is the original waterfront photo supplied by the user. The cover crops it in the canvas only. The two-color gradient and grain remain editable.
