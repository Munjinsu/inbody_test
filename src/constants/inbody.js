/**
 * InBody 체수분 분석 - 관리 부위 코드 정의
 */
export const BODY_PART = Object.freeze({
    RIGHT_ARM: 'RIGHT_ARM',
    LEFT_ARM:  'LEFT_ARM',
    RIGHT_LEG: 'RIGHT_LEG',
    LEFT_LEG:  'LEFT_LEG',
});

export const BODY_PART_OPTIONS = [
    { code: BODY_PART.RIGHT_ARM, label: '오른팔' },
    { code: BODY_PART.LEFT_ARM,  label: '왼팔' },
    { code: BODY_PART.RIGHT_LEG, label: '오른다리' },
    { code: BODY_PART.LEFT_LEG,  label: '왼다리' },
];

export const getBodyPartLabel = (code) =>
    BODY_PART_OPTIONS.find((o) => o.code === code)?.label ?? '';


/**
 * BWA 검사 방법 안내 - 9 스텝
 *
 * - layout 'intro'    : 인사 + 가이드 아이템 리스트 (스텝 1-4)
 * - layout 'instruct' : 큰 타이틀 + 일러스트 (스텝 5-9)
 *
 * - items[i].highlighted : 그라데이션 보더 애니메이션 적용 여부
 * - cta / ctaVariant    : 하단 버튼 라벨 / 시각 변형
 */
export const BWA_GUIDE_STEPS = [
    {
        layout: 'intro',
        title:  '안녕하세요',
        desc:   '체수분 관리를 시작할게요',
        items:  [],
        cta:    '시작',
        ctaVariant: 'primary',
    },
    {
        layout: 'intro',
        title:  '안녕하세요',
        desc:   '체수분 관리를 시작할게요',
        items: [
            { idx: '첫째', text: '기기에 건전지가 들어있어야 해요.', icon: 'battery', highlighted: true },
        ],
        cta: '다음',
        ctaVariant: 'primary',
    },
    {
        layout: 'intro',
        title:  '안녕하세요',
        desc:   '체수분 관리를 시작할게요',
        items: [
            { idx: '첫째', text: '기기에 건전지가 들어있어야 해요.', icon: 'battery',   highlighted: false },
            { idx: '둘째', text: 'BWA ON을 평지에 놓아 주세요.',     icon: 'device',    highlighted: true  },
        ],
        cta: '다음',
        ctaVariant: 'primary',
    },
    {
        layout: 'intro',
        title:  '안녕하세요',
        desc:   '체수분 관리를 시작할게요',
        items: [
            { idx: '첫째', text: '기기에 건전지가 들어있어야 해요.', icon: 'battery',   highlighted: false },
            { idx: '둘째', text: 'BWA ON을 평지에 놓아 주세요.',     icon: 'device',    highlighted: false },
            { idx: '셋째', text: '스마트폰 블루투스를 켜주세요.',    icon: 'bluetooth', highlighted: true  },
        ],
        cta: '다음',
        ctaVariant: 'primary',
    },
    {
        layout:  'instruct',
        title:   'BWA ON을\n단단하고 평형한\n바닥에 둡니다',
        desc:    '카펫이나 옷 위에 두지 마세요.',
        illust:  'device',
        cta:     '다음',
        ctaVariant: 'primary',
    },
    {
        layout:  'instruct',
        title:   '손발을 물티슈로\n3초 이상 닦아\n촉촉하게 해주세요',
        desc:    '손과 발이 건조하거나 각질이 많은 경우,\n검사가 원활히 진행되지 않을 수 있어요.',
        illust:  'wipe',
        cta:     '다음',
        ctaVariant: 'primary',
    },
    {
        layout:  'instruct',
        title:   '스마트폰을 선반, 가구 등\n시선이 닿는 데 올려두세요',
        desc:    '스마트폰을 들고 있으면\n결과에 영향이 갑니다.',
        illust:  'phone',
        cta:     '다음',
        ctaVariant: 'primary',
    },
    {
        layout:  'instruct',
        title:   '발판을 발로 살짝 눌러\n영점을 확인해 주세요',
        desc:    '발판을 발로 살짝 누르면\n기기 전원이 켜져요.\n반드시 기기에서 영점을 확인해 주세요.',
        illust:  'press',
        cta:     '다음',
        ctaVariant: 'primary',
    },
    {
        layout:  'instruct',
        title:   '맨발로 발판에 올라 뒤꿈치를\n발 전극에 맞추세요',
        desc:    '기기에서 영점이 확인되어야\n측정 모드로 전환되고,\n스마트폰과 BWA ON이 연결됩니다',
        illust:  'feet',
        cta:     '연결이 안되시나요?',
        ctaVariant: 'outline',
    },
];