export type Service = {
  title: string;
  description: string;
  price: string;
  icon: "bath" | "trim" | "spa" | "skin";
};

export type Package = {
  label: string;
  title: string;
  amount: string;
  note: string;
  items: string[];
  dark?: boolean;
  featured?: boolean;
};

export type GallerySlide = {
  title: string;
  caption: string;
  src: string;
  alt: string;
};

export const services: Service[] = [
  {
    title: "基础洁净浴",
    description: "清洁、护毛、耳眼护理、爪底修整，适合日常维持清爽状态。",
    price: "¥98 起",
    icon: "bath"
  },
  {
    title: "造型精修",
    description: "比熊圆头、泰迪萌宠装、猫咪局部修剪，保留轮廓也照顾舒适。",
    price: "¥168 起",
    icon: "trim"
  },
  {
    title: "毛发 SPA",
    description: "海藻泥膜、蓬松护理、静电管理，让长毛与卷毛更容易打理。",
    price: "¥138 起",
    icon: "spa"
  },
  {
    title: "敏感皮护理",
    description: "温和配方、皮肤观察、局部舒缓，适合皮屑、泛红或恢复期宠物。",
    price: "¥158 起",
    icon: "skin"
  }
];

export const steps = [
  {
    title: "到店评估",
    description: "确认疫苗、情绪、毛结、皮肤状态与主人期望，提前规避不适。"
  },
  {
    title: "分段洗护",
    description: "低泡清洁、重点部位二次护理，怕水宠物会加入短暂停顿。"
  },
  {
    title: "造型与记录",
    description: "修剪完成后拍照建档，同步护理建议与下一次适合到店时间。"
  }
];

export const packages: Package[] = [
  {
    label: "短毛猫犬",
    title: "清爽日常",
    amount: "¥98",
    note: "适合每 2-4 周一次的基础清洁。",
    items: ["沐浴护毛", "耳眼清洁", "爪底与脚毛", "基础状态记录"],
    dark: true
  },
  {
    label: "门店推荐",
    title: "蓬松焕新",
    amount: "¥198",
    note: "适合换毛季、长毛或需要拍照的宝贝。",
    items: ["深层洗护", "除浮毛梳理", "毛发 SPA", "护理前后照片"],
    featured: true
  },
  {
    label: "精致造型",
    title: "美容全案",
    amount: "¥288",
    note: "适合需要完整造型、轮廓修剪和细节护理。",
    items: ["全身造型设计", "面部与尾部精修", "皮毛状态建议", "30 天造型档案"]
  }
];

export const gallerySlides: GallerySlide[] = [
  {
    title: "接待等候区",
    caption: "温润木质前台、可视化护理窗口和主人等候座位，让进店第一刻保持安静从容。",
    src: "/assets/store-reception.png",
    alt: "中国高端宠物洗护店的接待等候区，暖色木质前台、产品展示墙和可视化洗护窗口"
  },
  {
    title: "独立洗护区",
    caption: "玻璃隔间分离干湿动线，恒温浴缸和专业耗材收纳让洗护流程清晰可见。",
    src: "/assets/store-bathing-suite.png",
    alt: "中国高端宠物洗护店的玻璃独立洗护间，分区浴缸、恒温灯光和专业洗护用品"
  },
  {
    title: "造型护理区",
    caption: "升降美容台、静音吹护设备和有序工具抽屉，适合精修、梳理与护理记录。",
    src: "/assets/store-grooming-studio.png",
    alt: "中国高端宠物洗护店的造型护理区，美容台、吹护设备、镜面和整洁工具抽屉"
  }
];
