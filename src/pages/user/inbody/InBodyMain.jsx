import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import HeadSub                from '../../../components/comm/HeadSub';
import BodyPartSettingEmpty   from '../../../components/inbody/BodyPartSettingEmpty';
import BodyPartSelect         from '../../../components/inbody/BodyPartSelect';
import BwaResultEmpty         from '../../../components/inbody/BwaResultEmpty';
import BwaGuide               from '../../../components/inbody/BwaGuide';

import URL   from '../../../constants/url';
import style from './InBodyMain.module.css';

const STEP = Object.freeze({
    LIST:   'list',     // 화면 1 (미설정) / 화면 3 (BWA 결과 없음) / 대시보드
    SELECT: 'select',   // 화면 2 (관리 부위 선택)  
    GUIDE:  'guide',    // 검사 방법 안내 (9 스텝)
});

const InBodyMain = () => {
    const navigate = useNavigate();


    const [step, setStep]         = useState(STEP.LIST);
    const [bodyParts, setBodyParts]    = useState([]);     // 설정된 관리 부위 코드
    // const [hasBwaResult, setHasBwaResult] = useState(false);  // BWA 검사 결과 존재 여부

    const goToSelect = useCallback(() => setStep(STEP.SELECT), []);
    const goToList   = useCallback(() => setStep(STEP.LIST),   []);
    const goToGuide  = useCallback(() => setStep(STEP.GUIDE),  []);

    const handleConfirmParts = useCallback((parts) => {
        setBodyParts(parts);
        setStep(STEP.LIST);
    }, []);

    const handleGuideComplete = useCallback(() => {
        // 측정 완료 시뮬레이션 - 대시보드 페이지로 이동
         navigate(URL.INBODY_MEASURE_START, { state: { bodyParts } });
     }, [navigate, bodyParts]);

    const isPartsConfigured = bodyParts.length > 0;

    const headerTitle = step === STEP.GUIDE ? '검사 방법 안내' : '체수분량 측정';

    // SELECT / GUIDE 에서 ←: LIST 로 복귀, LIST 에서는 HeadSub 기본(navigate(-1))
    const handleBack =
        step === STEP.SELECT ? goToList :
        step === STEP.GUIDE  ? goToList :
        undefined;

    return (
        <>
            <HeadSub title={headerTitle} onBack={handleBack} />

            <div id="sub-content" data-top-margin="0" data-layout="white" data-align="center">
                <div className="inner-wrap">
                    
                    {step === STEP.LIST && (
                        <section className={style.section}>
                            {!isPartsConfigured && (
                                <BodyPartSettingEmpty onStart={goToSelect} />
                            )}

                            {isPartsConfigured && (
                                  <BwaResultEmpty onStart={goToGuide} />
                            )}
                        </section>
                    )}

                    {step === STEP.SELECT && (
                        <BodyPartSelect
                            initialSelected={bodyParts}
                            onConfirm={handleConfirmParts}
                        />
                    )}

                    {step === STEP.GUIDE && (
                        <BwaGuide onComplete={handleGuideComplete} />
                    )}
                </div>
            </div>
        </>
    );
};

export default InBodyMain;