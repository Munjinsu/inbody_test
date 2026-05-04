import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

import URL from '../../../constants/url';

import style from './InBodyMeasureLoading.module.css';

const LOADING_MS = 5000;

const LOTTIE_SRC = `${process.env.PUBLIC_URL}/lottie/loading_animation.lottie`;

const InBodyMeasureLoading = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const t = setTimeout(() => {
            navigate(URL.INBODY_DASHBOARD, { replace: true });
        }, LOADING_MS);
        return () => clearTimeout(t);
    }, [navigate]);

    return (
        <div id="sub-content" data-top-margin="0" data-layout="white" data-align="center">
            <div className={style.wrap} role="status" aria-live="polite">
                <DotLottieReact
                    src={LOTTIE_SRC}
                    loop
                    autoplay
                    className={style.lottie}
                />
                <p className={style.text}>결과를 분석하고 있어요</p>
                <span className={style.srOnly}>측정 결과를 분석 중입니다</span>
            </div>
        </div>
    );
};

export default InBodyMeasureLoading;