import React from 'react';
import { useLocation } from 'react-router-dom';

import HeadSub from '../../../components/comm/HeadSub';
import { getBodyPartLabel, BODY_PART } from '../../../constants/inbody';

import style from './InBodyDashboard.module.css';

/* 데모용 mock 결과 - API 연동 시 교체 */
const MOCK_RESULT = {
    measuredAt: '2026.04.29',
    totalWater: 34.2,
    totalDelta: +0.5,
    parts: {
        [BODY_PART.RIGHT_ARM]: { value: 2.1, status: 'normal' },
        [BODY_PART.LEFT_ARM]:  { value: 2.0, status: 'normal' },
        [BODY_PART.RIGHT_LEG]: { value: 5.4, status: 'warn'   },
        [BODY_PART.LEFT_LEG]:  { value: 5.2, status: 'normal' },
    },
};

const STATUS = {
    normal: { text: '정상',     cls: 'statusNormal' },
    warn:   { text: '부종 주의', cls: 'statusWarn'   },
};

const InBodyDashboard = () => {
    const location = useLocation();

    // navigate state 우선, 없으면 mock 의 모든 부위로 fallback (직접 진입/새로고침 대응)
    const bodyParts = location.state?.bodyParts?.length
        ? location.state.bodyParts
        : Object.keys(MOCK_RESULT.parts);

    const r    = MOCK_RESULT;
    const isUp = r.totalDelta >= 0;
    const sign = isUp ? '+' : '';

    return (
        <>
            <HeadSub title="체수분량 분석" />

            <div id="sub-content" data-top-margin="0" data-layout="white">
                <div className="inner-wrap" data-top-padding="0">
                    <div className={style.wrap}>
                        <p className={style.measuredAt}>{r.measuredAt} 측정</p>

                        <section className={style.summary}>
                            <h3 className={style.label}>총 체수분량</h3>
                            <div className={style.totalRow}>
                                <strong className={style.totalValue}>{r.totalWater}</strong>
                                <span className={style.unit}>L</span>
                                <span className={`${style.delta} ${isUp ? style.deltaUp : style.deltaDown}`}>
                                    {sign}{r.totalDelta}L
                                </span>
                            </div>
                            <p className={style.subtext}>전일 대비</p>
                        </section>

                        <section className={style.partsSection}>
                            <h3 className={style.label}>부위별 체수분</h3>
                            <ul className={style.partsList}>
                                {bodyParts.map((code) => {
                                    const part = r.parts[code];
                                    const s    = STATUS[part?.status ?? 'normal'];
                                    return (
                                        <li key={code} className={style.partItem}>
                                            <span className={style.partLabel}>{getBodyPartLabel(code)}</span>
                                            <div className={style.partRight}>
                                                <span className={style.partValue}>
                                                    {part?.value !== undefined ? `${part.value}L` : '—'}
                                                </span>
                                                <span className={`${style.partStatus} ${style[s.cls]}`}>
                                                    {s.text}
                                                </span>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
};

export default InBodyDashboard;
