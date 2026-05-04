import React from 'react';

import style from './BwaResultEmpty.module.css';

/**
 * 화면 3 — 관리 부위는 설정됐으나 BWA 검사 결과가 없을 때
 *
 * @param {() => void} onStart  "검사하고 데이터 분석 받기" 클릭 콜백
 */
const BwaResultEmpty = ({ onStart }) => {
    return (
        <div className={style.wrap}>
            <h2 className={style.title}>BWA검사 결과가 없어요</h2>
            <p className={style.desc}>
                간단한 BWA 검사로
                <br />
                관리 부위가 붓는지 매일 확인해 보세요
            </p>

            <div
                className={style.illust}
                role="img"
                aria-label="InBody BWA 측정 기기"
            />

            <button
                type="button"
                className={style.startBtn}
                onClick={onStart}
            >
                검사하고 데이터 분석 받기
            </button>
        </div>
    );
};

export default BwaResultEmpty;