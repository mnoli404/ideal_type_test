/**
 * 결과 카드 히어로 일러스트 (이미지 영역만). 멘트·상세 해설 등은 quiz-data 그대로.
 *
 * 남자친구 찾기(male): 기존 /results/*.png
 * 여자친구 찾기(female): /results/female/*.png — 순서 rust, 404, javascript, c++, typescript, python, c#, java, swift
 */

export type ResultSeekerGender = "male" | "female";

/** 남자친구 모드(일러스트가 남성) — 파트너 id → 이미지 */
export const RESULT_HERO_IMAGE_BY_PARTNER_ID: Record<string, string> = {
  javascript: "/results/javascript.png",
  python: "/results/python.png",
  java: "/results/java.png",
  csharp: "/results/csharp.png",
  cpp: "/results/cpp.png",
  typescript: "/results/typescript.png",
  rust: "/results/rust.png",
  swift: "/results/swift.png",
};

/** 여자친구 모드(일러스트가 여성) */
export const RESULT_HERO_IMAGE_FEMALE_BY_PARTNER_ID: Record<string, string> = {
  rust: "/results/female/rust.png",
  javascript: "/results/female/javascript.png",
  cpp: "/results/female/cpp.png",
  typescript: "/results/female/typescript.png",
  python: "/results/female/python.png",
  csharp: "/results/female/csharp.png",
  java: "/results/female/java.png",
  swift: "/results/female/swift.png",
};

export const NOT_FOUND_HERO_IMAGE = "/results/not-found.png";
export const NOT_FOUND_HERO_IMAGE_FEMALE = "/results/female/not-found.png";

export function getResultHeroImageSrc(
  partnerId: string,
  seekerGender: ResultSeekerGender
): string | undefined {
  if (seekerGender === "female") {
    return RESULT_HERO_IMAGE_FEMALE_BY_PARTNER_ID[partnerId];
  }
  return RESULT_HERO_IMAGE_BY_PARTNER_ID[partnerId];
}

export function getNotFoundHeroImageSrc(seekerGender: ResultSeekerGender): string {
  return seekerGender === "female" ? NOT_FOUND_HERO_IMAGE_FEMALE : NOT_FOUND_HERO_IMAGE;
}
