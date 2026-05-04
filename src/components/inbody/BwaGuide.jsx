import React, { useCallback, useState } from 'react';

import { BWA_GUIDE_STEPS } from '../../constants/inbody';

import style from './BwaGuide.module.css';

// guide icon (intro 단계)
import iconBattery   from '../../images/inbody/i_inbody_step_01.svg';
import iconDevice    from '../../images/inbody/i_inbody_step_02.svg';
import iconBluetooth from '../../images/inbody/i_inbody_step_03.svg';

// instruct 일러스트 (스텝 5-9)
import illustDevice  from '../../images/inbody/img_inbody_02.png';
import illustWipe  from '../../images/inbody/img_inbody_03.png';
import illustPhone    from '../../images/inbody/img_inbody_04.png';
import illustPress   from '../../images/inbody/img_inbody_05.png';
import illustFeet   from '../../images/inbody/img_inbody_06.png';


const TOTAL_STEPS = BWA_GUIDE_STEPS.length;

const ICON_MAP = {
    battery:   iconBattery,
    device:    iconDevice,
    bluetooth: iconBluetooth,
};

const ILLUST_MAP = {
    device: illustDevice,   // 스텝 5
    wipe:   illustWipe,     // 스텝 6
    phone:  illustPhone,    // 스텝 7
    press:  illustPress,    // 스텝 8
    feet:   illustFeet,     // 스텝 9
};

const ILLUST_LABEL = {
    device: 'BWA ON 기기를 평지에 두는 모습',
    wipe:   '물티슈로 손발을 닦는 모습',
    phone:  '스마트폰을 선반에 올려두는 모습',
    press:  '발판을 발로 누르는 모습',
    feet:   '맨발로 발판에 올라가는 모습',
};


/**
 * BWA 검사 방법 안내 — 9 스텝 슬라이드 가이드
 *
 * @param {() => void} onComplete  마지막 스텝 CTA 클릭 콜백
 */
const BwaGuide = ({ onComplete }) => {
    const [stepIdx, setStepIdx] = useState(0);
    const [animKey, setAnimKey] = useState(0); // 슬라이드 애니메이션 재실행을 위한 remount key

    const step   = BWA_GUIDE_STEPS[stepIdx];
    const isLast = stepIdx === TOTAL_STEPS - 1;

    const goNext = useCallback(() => {
        if (isLast) {
            onComplete?.();
            return;
        }
        setStepIdx((i) => i + 1);
        setAnimKey((k) => k + 1);
    }, [isLast, onComplete]);

    return (
        <div className={style.wrap}>
            
            <div key={animKey} className={style.slide}>
                {step.layout === 'intro'
                    ? <IntroLayout step={step} />
                    : <InstructLayout step={step} />}
            </div>

            <div className={style.fixedFooter}>
                <button 
                    type="button"
                    className={`${style.cta} ${step.ctaVariant === 'outline' ? style.ctaOutline : style.ctaPrimary}`}
                    onClick={goNext}
                >
                    {step.cta}
                </button>
            </div>
        </div>
    );
};

/* ---------- intro layout (스텝 1-4) ---------- */
const IntroLayout = ({ step }) => (
    <div className={style.intro}>
        <h2 className={style.introTitle}>{step.title}</h2>
        <p  className={style.introDesc}>{step.desc}</p>

        {step.items.length > 0 && (
            <ul className={style.guideList}>
                {step.items.map((item, i) => (
                    <li
                        key={item.idx}
                        className={`${style.guideItem} ${item.highlighted ? style.guideItemActive : ''} ${item.highlighted ? style.guideItemEnter : ''}`}
                    >
                        <span className={style.guideIcon} aria-hidden="true">
                            <img
                                src={ICON_MAP[item.icon]}
                                alt=""
                                className={style.guideIconImg}
                            />
                        </span>
                        <div className={style.guideText}>
                            <strong className={style.guideIdx}>{item.idx}</strong>
                            <p className={style.guideMsg}>{item.text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        )}
    </div>
);

/* ---------- instruct layout (스텝 5-9) ---------- */
const InstructLayout = ({ step }) => (
    <div className={style.instruct}>
        <h2 className={style.instructTitle}>{step.title}</h2>
        <p  className={style.instructDesc}>{step.desc}</p>

        <img
            src={ILLUST_MAP[step.illust]}
            alt={ILLUST_LABEL[step.illust] ?? ''}
            className={style.instructIllust}
        />
    </div>
);


export default BwaGuide;