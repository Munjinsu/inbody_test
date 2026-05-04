import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import HeadSub      from '../../../components/comm/HeadSub';
import BwaInfoSheet from '../../../components/inbody/BwaInfoSheet';

import URL from '../../../constants/url';

import illustDeviceZero from '../../../images/inbody/img_inbody_05.png';
import arrowRight from '../../../images/common/i_arrow_right_main.svg';

import style from './InBodyMeasureStart.module.css';

const InBodyMeasureStart = () => {
    const navigate = useNavigate();

    const [sheetOpen, setSheetOpen] = useState(false);

    const handleNext = useCallback(() => {
        navigate(URL.INBODY_MEASURE_PROGRESS);
    }, [navigate]);

    const openSheet  = useCallback(() => setSheetOpen(true),  []);
    const closeSheet = useCallback(() => setSheetOpen(false), []);

    return (
        <>
            <HeadSub title="검사 방법 안내" />

            <div id="sub-content" data-top-margin="0" data-layout="white" data-align="center">
                <div className="inner-wrap">

                    <div className={style.wrap}>
                        <h2 className={style.title}>
                            검사를 시작할게요
                            <br />
                            발판을 눌러 기기를 켜주세요
                        </h2>
                        <p className={style.desc}>
                            전원이 켜지면 기기 화면에 영점이 보여요.
                        </p>

                        <img
                            src={illustDeviceZero}
                            alt="BWA 측정 기기"
                            className={style.illust}
                        />

                    </div>
                </div>

                <div className={style.fixedFooter}>
                    <button
                        type="button"
                        className={style.helpBtn}
                        onClick={openSheet}
                    >
                        검사 도움말 보기
                        <span aria-hidden="true" className={style.arrow}>
                            <img src={arrowRight} alt="검사 도움말 보기 화살표" />
                        </span>
                    </button>

                    <button
                        type="button"
                        className={style.nextBtn}
                        onClick={handleNext}
                    >
                        다음
                    </button>
                </div>
            </div>

            <BwaInfoSheet open={sheetOpen} onDismiss={closeSheet} />
        </>
    );
};

export default InBodyMeasureStart;