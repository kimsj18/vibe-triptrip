/**
 * URL 경로 상수 관리
 * 
 * 다이나믹 라우팅을 포함한 모든 URL 경로를 한 곳에서 관리합니다.
 * Next.js Link 컴포넌트에서 사용할 수 있도록 설계되었습니다.
 */

// ============================================
// URL 경로 상수
// ============================================

/**
 * 인증 관련 URL
 */
export const AUTH_URL = {
  /** 로그인 페이지 */
  LOGIN: '/auth/login',
  /** 회원가입 페이지 */
  SIGNUP: '/auth/signup',
} as const;

/**
 * 여행(일기) 관련 URL
 */
export const TRIP_URL = {
  /** 일기 목록 페이지 */
  LIST: '/trips',
  /** 새 일기 작성 페이지 */
  NEW: '/tripNew',
} as const;

/**
 * 다이나믹 라우팅 URL 생성 함수
 */
export const getTripDetailUrl = (id: string) => `/trips/${id}`;

// ============================================
// URL 메타데이터
// ============================================

export type AccessType = 'PUBLIC' | 'MEMBER_ONLY';
export type VisibilityType = boolean;

export interface UrlMetadata {
  /** 접근 가능 상태 */
  access: AccessType;
  /** 네비게이션 노출 여부 */
  navigation: boolean;
  /** 배너 노출 여부 */
  banner: boolean;
}

/**
 * URL 경로별 메타데이터
 * 
 * @example
 * ```typescript
 * URL_METADATA[url].access // 'PUBLIC' | 'MEMBER_ONLY'
 * URL_METADATA[url].navigation // true | false
 * URL_METADATA[url].banner // true | false
 * ```
 */
export const URL_METADATA: Record<string, UrlMetadata> = {
  // 로그인
  [AUTH_URL.LOGIN]: {
    access: 'PUBLIC',
    navigation: false,
    banner: false,
  },

  // 회원가입
  [AUTH_URL.SIGNUP]: {
    access: 'PUBLIC',
    navigation: false,
    banner: false,
  },

  // 일기 목록
  [TRIP_URL.LIST]: {
    access: 'PUBLIC',
    navigation: true,
    banner: true,
  },

  // 새 일기 작성
  [TRIP_URL.NEW]: {
    access: 'MEMBER_ONLY',
    navigation: true,
    banner: false,
  },
} as const;

// ============================================
// 유틸리티 함수
// ============================================

/**
 * URL의 메타데이터를 반환합니다.
 * 
 * @param url - 조회할 URL
 * @returns URL 메타데이터 또는 null
 * 
 * @example
 * ```typescript
 * const metadata = getUrlMetadata('/trips');
 * if (metadata?.navigation) {
 *   // 네비게이션에 표시
 * }
 * ```
 */
export const getUrlMetadata = (url: string): UrlMetadata | null => {
  return URL_METADATA[url] || null;
};

/**
 * URL이 공개 접근 가능한지 확인합니다.
 * 
 * @param url - 확인할 URL
 * @returns 공개 접근 가능 여부
 */
export const isPublicUrl = (url: string): boolean => {
  const metadata = getUrlMetadata(url);
  return metadata?.access === 'PUBLIC' || false;
};

/**
 * URL이 회원 전용인지 확인합니다.
 * 
 * @param url - 확인할 URL
 * @returns 회원 전용 여부
 */
export const isMemberOnlyUrl = (url: string): boolean => {
  const metadata = getUrlMetadata(url);
  return metadata?.access === 'MEMBER_ONLY' || false;
};

/**
 * URL이 네비게이션에 표시되어야 하는지 확인합니다.
 * 
 * @param url - 확인할 URL
 * @returns 네비게이션 표시 여부
 */
export const isNavigationVisible = (url: string): boolean => {
  const metadata = getUrlMetadata(url);
  return metadata?.navigation || false;
};

/**
 * URL이 배너에 표시되어야 하는지 확인합니다.
 * 
 * @param url - 확인할 URL
 * @returns 배너 표시 여부
 */
export const isBannerVisible = (url: string): boolean => {
  const metadata = getUrlMetadata(url);
  return metadata?.banner || false;
};

/**
 * 네비게이션에 표시할 모든 URL 목록을 반환합니다.
 * 
 * @returns 네비게이션 표시 URL 배열
 */
export const getNavigationUrls = (): string[] => {
  return Object.keys(URL_METADATA).filter(url => 
    URL_METADATA[url].navigation === true
  );
};

/**
 * 배너에 표시할 모든 URL 목록을 반환합니다.
 * 
 * @returns 배너 표시 URL 배열
 */
export const getBannerUrls = (): string[] => {
  return Object.keys(URL_METADATA).filter(url => 
    URL_METADATA[url].banner === true
  );
};

// ============================================
// 다이나믹 라우팅 지원
// ============================================

/**
 * 일기 상세 페이지 메타데이터 (다이나믹 라우팅)
 * 
 * @example
 * ```typescript
 * const metadata = getTripDetailMetadata();
 * // {
 * //   access: 'MEMBER_ONLY',
 * //   navigation: true,
 * //   banner: true,
 * // }
 * ```
 */
export const getTripDetailMetadata = (): UrlMetadata => {
  return {
    access: 'MEMBER_ONLY',
    navigation: true,
    banner: true,
  };
};

/**
 * 특정 ID의 일기 상세 URL이 회원 전용인지 확인합니다.
 * 
 * @returns 회원 전용 여부
 */
export const isTripDetailMemberOnly = (): boolean => {
  return getTripDetailMetadata().access === 'MEMBER_ONLY';
};

/**
 * 일기 상세 URL이 네비게이션에 표시되어야 하는지 확인합니다.
 * 
 * @returns 네비게이션 표시 여부
 */
export const isTripDetailNavigationVisible = (): boolean => {
  return getTripDetailMetadata().navigation === true;
};

/**
 * 일기 상세 URL이 배너에 표시되어야 하는지 확인합니다.
 * 
 * @returns 배너 표시 여부
 */
export const isTripDetailBannerVisible = (): boolean => {
  return getTripDetailMetadata().banner === true;
};

