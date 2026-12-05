import balluffDetection from "@/assets/objects/detections/balluff-detection.jpg.asset.json";
import bottleDetection from "@/assets/objects/detections/bottle-detection.jpg.asset.json";
import boxesDetection from "@/assets/objects/detections/boxes-detection.jpeg.asset.json";
import closedCoverDetection from "@/assets/objects/detections/closed-cover-detection.jpg.asset.json";
import handToolDetection from "@/assets/objects/detections/hand-tool-detection.png.asset.json";
import mushroomDetection from "@/assets/objects/detections/mushroom-detection.jpg.asset.json";
import machinedPartsDetection from "@/assets/objects/detections/machined-parts-detection.jpg.asset.json";
import platesDetection from "@/assets/objects/detections/plates-detection.jpg.asset.json";
import reflectivePartsDetection from "@/assets/objects/detections/reflective-parts-detection.jpg.asset.json";
import ringsDetection from "@/assets/objects/detections/rings-detection.jpg.asset.json";
import type { Lang } from "@/i18n/lang";

export type ObjectClip = {
  id: string;
  image: string;
  name: Record<Lang, string>;
  note: Record<Lang, string>;
};

export const objectClips: ObjectClip[] = [
  {
    id: "balluff-part",
    image: balluffDetection.url,
    name: { en: "Industrial component", zh: "工业零部件", ja: "産業用部品" },
    note: { en: "6DOF pose on a dark, low-contrast part", zh: "暗色低对比度零件的 6DOF 位姿", ja: "暗く低コントラストな部品の6DOF姿勢" },
  },
  {
    id: "transparent-bottle",
    image: bottleDetection.url,
    name: { en: "Transparent bottle", zh: "透明瓶", ja: "透明ボトル" },
    note: { en: "Pose estimation on transparent plastic", zh: "透明塑料件的位姿估计", ja: "透明プラスチックの姿勢推定" },
  },
  {
    id: "cardboard-boxes",
    image: boxesDetection.url,
    name: { en: "Cardboard boxes", zh: "纸箱", ja: "段ボール箱" },
    note: { en: "Multiple objects localized in one frame", zh: "单帧内定位多个物体", ja: "1フレームで複数の物体を位置検出" },
  },
  {
    id: "closed-covers",
    image: closedCoverDetection.url,
    name: { en: "Metal covers", zh: "金属盖板", ja: "金属カバー" },
    note: { en: "Random bin picking with overlapping parts", zh: "重叠零件的随机料箱抓取", ja: "重なり合う部品のランダムビンピッキング" },
  },
  {
    id: "hand-tool",
    image: handToolDetection.url,
    name: { en: "Hand tool", zh: "手持工具", ja: "ハンドツール" },
    note: { en: "Stable pose while the object is handled", zh: "物体被手持时的稳定姿态", ja: "手で扱っている間も安定した姿勢" },
  },
  {
    id: "mushrooms",
    image: mushroomDetection.url,
    name: { en: "Mushrooms", zh: "蘑菇", ja: "キノコ" },
    note: { en: "Soft products with natural variation", zh: "形态自然变化的柔软产品", ja: "自然なばらつきのある柔らかい対象物" },
  },
  {
    id: "machined-parts",
    image: machinedPartsDetection.url,
    name: { en: "Machined parts", zh: "机加工零件", ja: "機械加工部品" },
    note: { en: "Localization in a dense, reflective bin", zh: "密集反光料箱中的定位", ja: "密集して反射する箱の中での位置検出" },
  },
  {
    id: "metal-plates",
    image: platesDetection.url,
    name: { en: "Metal plates", zh: "金属板件", ja: "金属プレート" },
    note: { en: "Multiple orientations detected together", zh: "同时检测多个方向", ja: "複数の向きを同時に検出" },
  },
  {
    id: "reflective-fittings",
    image: reflectivePartsDetection.url,
    name: { en: "Reflective fittings", zh: "反光接头", ja: "反射する継手" },
    note: { en: "6DOF poses on mirror-finish surfaces", zh: "镜面表面的 6DOF 位姿", ja: "鏡面仕上げ表面での6DOF姿勢" },
  },
  {
    id: "rings",
    image: ringsDetection.url,
    name: { en: "Rings", zh: "环形零件", ja: "リング" },
    note: { en: "Small overlapping parts localized at once", zh: "同时定位细小重叠零件", ja: "重なり合う小型部品を一度に位置検出" },
  },
];