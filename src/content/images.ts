import type { ContentPageKey } from "./types";

export const px = (id: number, w = 1200, h = 800, ext = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const heroImages: Record<ContentPageKey, string> = {
  home: px(15531325, 1800, 1100),
  proposal: px(36579415, 1800, 1100),
  elopement: px(36579390, 1800, 1100),
  wedding: px(32994465, 1800, 1100),
};

export const aboutImage = px(10573397, 900, 1100);

const proposalSet = [
  px(36579415),
  px(17050566),
  px(31356131, 1200, 800, "png"),
  px(38540299),
  px(12130177),
  px(6657782),
];
const elopeSet = [px(4942869, 900, 1100), px(4942938, 900, 1100), px(6967925, 900, 1100), px(36579390)];
const weddingSet = [
  px(32994465),
  px(12954016),
  px(32476128),
  px(15531325),
  px(33575739),
  px(10573397),
];

export const featuredImages: Record<ContentPageKey, string[]> = {
  home: [px(6657782), px(4942869, 1200, 1000), px(32994465)],
  proposal: proposalSet,
  elopement: elopeSet,
  wedding: weddingSet,
};

export const beyondImages: Record<ContentPageKey, string[]> = {
  home: [px(36579415, 900, 1200), px(4942938, 900, 1200), px(12954016, 900, 1200)],
  proposal: [px(15258810, 1200, 800, "png"), px(50630), px(10573397), px(38540299), px(12130177), px(6770737)],
  elopement: [px(33575739), px(15257995, 1200, 800, "png"), px(9143446), px(17050566)],
  wedding: [px(12954016), px(32476128), px(31356131, 1200, 800, "png"), px(36579390)],
};

export const blogImages = [px(17050566), px(4942869, 900, 900), px(32994465)];
