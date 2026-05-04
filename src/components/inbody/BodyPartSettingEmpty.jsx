import React from 'react';

import style from './BodyPartSettingEmpty.module.css';

/**
 * 화면 1 — 관리 부위 미설정 안내
 *
 * @param {() => void} onStart  "관리 부위 설정하기" 클릭 콜백
 */
const BodyPartSettingEmpty = ({ onStart }) => {
    return (
        <div className={style.wrap}>
            <h2 className={style.title}>관리 부위를 설정해주세요</h2>
            <p className={style.desc}>
                체수분 분석이 필요한 부위를 설정하고
                
                데이터에 기반한 부종 변화를 확인하세요.
            </p>

            <div
                className={style.illust}
                role="img"
                aria-label="관리 부위 설정 안내 일러스트"
            />

            <button
                type="button"
                className={style.startBtn}
                onClick={onStart}
            >
                관리 부위 설정하기
            </button>
        </div>
    );
};

export default BodyPartSettingEmpty;