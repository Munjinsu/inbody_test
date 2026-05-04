import React, { useCallback, useState } from 'react';
import { BODY_PART_OPTIONS } from '../../constants/inbody';
import style from './BodyPartSelect.module.css';

/**
 * 화면 2 — 관리 부위 선택 (풀 페이지)
 * 헤더는 부모(InBodyMain)의 HeadSub 을 그대로 사용.
 *
 * @param {string[]}                    initialSelected
 * @param {(parts: string[]) => void}   onConfirm
 */

const BodyPartSelect = ({ initialSelected = [], onConfirm }) => {
    const [selected, setSelected] = useState(initialSelected);

    const toggle = useCallback((code) => {
        setSelected((prev) =>
            prev.includes(code)
                ? prev.filter((c) => c !== code)
                : [...prev, code]
        );
    }, []);

    const handleConfirm = useCallback(() => {
        if (selected.length === 0) return;
        onConfirm?.(selected);
    }, [onConfirm, selected]);

    return (
        <>
            <div className={style.head}>
                <h3 className={style.title}>관리 부위</h3>
                <p className={style.desc}>아래중 관리가 필요한 부위를 선택해주세요.</p>
            </div>

            <ul className={style.list}>
                {BODY_PART_OPTIONS.map((opt) => {
                    const checked = selected.includes(opt.code);
                    return (
                        <li key={opt.code}>
                            <label
                                className={`${style.item} ${checked ? style.itemChecked : ''}`}
                            >
                                <input
                                    type="checkbox"
                                    className={style.checkInput}
                                    checked={checked}
                                    onChange={() => toggle(opt.code)}
                                />
                                <span className={style.checkBox} aria-hidden="true" />
                                <span className={style.label}>{opt.label}</span>
                            </label>
                        </li>
                    );
                })}
            </ul>

            {/*
                viewport 기준 fixed 푸터.
                inner-wrap 의 padding-bottom 이 충분히 커서 스크롤 시 마지막 항목이 가려지지 않음.
            */}
            <div className={style.fixedFooter}>
                <button
                    type="button"
                    className={style.confirmBtn}
                    onClick={handleConfirm}
                    disabled={selected.length === 0}
                >
                    확인
                </button>
            </div>
        </>
    );
};

export default BodyPartSelect;