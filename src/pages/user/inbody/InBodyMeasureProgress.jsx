import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import HeadSub from '../../../components/comm/HeadSub';
import URL    from '../../../constants/url';

import style from './InBodyMeasureProgress.module.css';

import illust10 from '../../../images/inbody/img_inbody_10.png';
import illust02 from '../../../images/inbody/img_inbody_04.png';
import illust03 from '../../../images/inbody/img_inbody_07.png';
import illust04 from '../../../images/inbody/img_inbody_08.png';
import illust05 from '../../../images/inbody/img_inbody_06.png';
import illust08 from '../../../images/inbody/img_inbody_09.png';
import illust09 from '../../../images/inbody/img_inbody_09.png';
import illust11 from '../../../images/inbody/img_inbody_11.png';
import illust12 from '../../../images/inbody/img_inbody_12.png';



// 임시 하드코딩 측정값 - 실제 환경에선 네이티브 브릿지로부터 수신
const MOCK_WEIGHT = 56.8;

/**
 * extras 종류:
 *   - { type: 'connecting', text }       : 일러스트 위 작은 회색 안내문
 *   - { type: 'weight', value }          : 체중 박스
 *   - { type: 'warning', text }          : 일러스트 아래 경고 박스
 *   - { type: 'percent', value }         : 큰 퍼센트 텍스트
 *   - { type: 'confirm', enabled }       : 하단 확인 버튼 (마지막 2스텝)
 */
const STEPS = [
    {
        title:  '연결이 완료되면\n검사가 시작됩니다',
        illust: illust10,
        illustAlt: '발판 위에 서 있는 모습',
        extras: [{ type: 'connecting', text: 'BWA 연결중...' }],
    },
    {
        title:  '체중을 잴게요!\n정확한 측정을 위해\n움직이지 마세요',
        illust: illust02,
        illustAlt: '발판 위에 서 있는 모습',
        extras: [{ type: 'weight', value: MOCK_WEIGHT }],
    },
    {
        title:  '핸들을 배꼽 높이로 들고\n양팔이 몸통에 닿지 않게\n쭉 펴세요',
        illust: illust03,
        illustAlt: '핸들을 들고 양팔을 펴는 자세',
        extras: [],
    },
    {
        title:  '손잡이를 잡고\n엄지를 전극에 대세요',
        illust: illust04,
        illustAlt: '손잡이의 엄지 전극',
        extras: [],
    },
    {
        title:  '손발의 접촉 상태를\n확인하고 있어요',
        illust: illust05,
        illustAlt: '발판 위 발 접촉 상태',
        extras: [{
            type: 'warning',
            text: '정확한검사를 위해 손발이 촉촉한 상태인지,\n전극에 제대로 닿아있는지 확인해주세요',
        }],
    },
    {
        title:  '주기적인 BWA 검사로\n체수분 변화를 확인하세요',
        illust: illust11,
        illustAlt: '발판 위 발 접촉 상태',
        extras: [{ type: 'percent', value: 80 }],
    },
    {
        title:  '',
        illust: illust12,
        illustAlt: '기록완료 도장 찍는 모습',
        extras: [],
    },
    {
        title:  '발판에서 내려와\n결과를 확인하세요',
        illust: illust08,
        illustAlt: '발판에서 내려오는 모습',
        extras: [{ type: 'confirm', enabled: false }],
    },
    {
        title:  '발판에서 내려와\n결과를 확인하세요',
        illust: illust09,
        illustAlt: '발판에서 내려오는 모습',
        extras: [{ type: 'confirm', enabled: true }],
    },
];

const TOTAL = STEPS.length;

const InBodyMeasureProgress = () => {
    const navigate = useNavigate();
    const [stepIdx, setStepIdx] = useState(0);

    const step   = STEPS[stepIdx];
    const isLast = stepIdx === TOTAL - 1;

    const confirmExtra = step.extras.find((e) => e.type === 'confirm');
    const hasConfirm   = Boolean(confirmExtra);
    const confirmEnabled = confirmExtra?.enabled === true;

    const goToLoading = useCallback(() => {
        navigate(URL.INBODY_MEASURE_LOADING);
    }, [navigate]);

    // 화면 탭 → 다음 스텝
    // 마지막 스텝(확인 활성화)은 탭 비활성, CTA 버튼으로만 진행
    const handleAreaTap = useCallback(() => {
        if (isLast) return;
        setStepIdx((i) => Math.min(i + 1, TOTAL - 1));
    }, [isLast]);

    const handleKeyDown = useCallback((e) => {
        if (isLast) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setStepIdx((i) => Math.min(i + 1, TOTAL - 1));
        }
    }, [isLast]);

    return (
        <>
            <HeadSub title="검사 방법 안내" />

            <div id="sub-content" data-top-margin="0" data-layout="white" data-align="center">
                <div className="inner-wrap" data-botm-padding="0">
                    <div
                        className={style.tapArea}
                        role={isLast ? undefined : 'button'}
                        tabIndex={isLast ? -1 : 0}
                        aria-label={isLast ? undefined : '다음 단계로 이동'}
                        onClick={handleAreaTap}
                        onKeyDown={handleKeyDown}
                    >
                        <div className={style.wrap}>
                            <div key={stepIdx} className={style.slide}>
                                <h2 className={style.title}>{step.title}</h2>

                                {/* connecting 안내문은 일러스트 위 */}
                                {step.extras.filter((e) => e.type === 'connecting').map((e, i) => (
                                    <p key={`c${i}`} className={style.connecting}>{e.text}</p>
                                ))}

                                <img
                                    src={step.illust}
                                    alt={step.illustAlt}
                                    className={style.illust}
                                />

                                {/* 일러스트 아래 부가 요소들 */}
                                {step.extras.map((e, i) => {
                                    switch (e.type) {
                                        case 'weight':
                                            return (
                                                <div key={i} className={style.weightBox}>
                                                    <strong className={style.weightValue}>{e.value}</strong>
                                                    <span className={style.weightUnit}>kg</span>
                                                </div>
                                            );
                                        case 'warning':
                                            return (
                                                <div key={i} className={style.warning}>
                                                    <span className={style.warningIcon} aria-hidden="true">!</span>
                                                    <p className={style.warningText}>{e.text}</p>
                                                </div>
                                            );
                                        case 'percent':
                                            return (
                                                <p key={i} className={style.percent}>
                                                    <span className={style.percentNum}>{e.value}</span>
                                                    <span className={style.percentSign}>%</span>
                                                </p>
                                            );
                                        default:
                                            return null;
                                    }
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {hasConfirm && (
                    <div className={style.fixedFooter}>
                        <button
                            type="button"
                            className={`${style.confirmBtn} ${confirmEnabled ? style.confirmBtnActive : style.confirmBtnDisabled}`}
                            onClick={confirmEnabled ? goToLoading : undefined}
                            disabled={!confirmEnabled}
                            aria-disabled={!confirmEnabled}
                        >
                            확인
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default InBodyMeasureProgress;