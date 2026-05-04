import React from 'react';
import { BottomSheet } from 'react-spring-bottom-sheet';
import 'react-spring-bottom-sheet/dist/style.css';

import style from './BottomSheetBase.module.css';

/**
 * 공통 BottomSheet 베이스
 * - aftcr-web의 BottomSheet 사용 패턴과 동일
 * - 헤더(타이틀 + X 닫기) + 본문 + (선택) 하단 고정 버튼
 *
 * @param {boolean}    open
 * @param {() => void} onDismiss
 * @param {string}     title
 * @param {React.ReactNode} children   본문
 * @param {React.ReactNode} footer     하단 고정 영역 (확인 버튼 등)
 * @param {boolean}    blocking        딤(스크림) 활성화 여부 (default true)
 * @param {string}     ariaLabel
 */
const BottomSheetBase = ({
    open,
    onDismiss,
    title,
    children,
    footer,
    blocking = true,
    ariaLabel,
}) => {
    return (
        <BottomSheet
            open={open}
            onDismiss={onDismiss}
            blocking={blocking}
            scrollLocking={true}
            expandOnContentDrag={false}
            snapPoints={({ minHeight, maxHeight }) =>
                Math.min(minHeight, maxHeight * 0.9)
            }
            aria-label={ariaLabel || title}
            header={
                <div className={style.header}>
                    {title ? <h3 className={style.title}>{title}</h3> : <span />}
                    <button
                        type="button"
                        className={style.closeBtn}
                        onClick={onDismiss}
                        aria-label="닫기"
                    ></button>
                </div>
            }
            footer={footer ? <div className={style.footer}>{footer}</div> : undefined}
        >
            <div className={style.body}>{children}</div>
        </BottomSheet>
    );
};

export default BottomSheetBase;