// src/components/inbody/BwaInfoSheet.jsx

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import BottomSheetBase from '../comm/BottomSheetBase';

import illustWipe1 from '../../images/inbody/img_inbody_03.png';
import illustWipe2 from '../../images/inbody/img_inbody_03.png';
import illustPhone from '../../images/inbody/img_inbody_04.png';

import style from './BwaInfoSheet.module.css';

const SLIDES = [
    {
        text:   '검사 전 손발을 물티슈로 3초 이상 닦아\n촉촉하게 해주세요.',
        illust: illustWipe1,
        alt:    '손에 물티슈를 대는 모습',
    },
    {
        text:   '손, 발에 물티슈를 3초 이상 대고\n촉촉하게 닦아주세요',
        illust: illustWipe2,
        alt:    '손과 발을 물티슈로 닦는 모습',
    },
    {
        text:   '스마트폰을 들고 있으면 결과에 영향이 가요.\n선반, 가구 등 눈에 잘 보이는 곳에 올려두세요.',
        illust: illustPhone,
        alt:    '스마트폰을 선반에 올려두는 모습',
    },
];

/**
 * 정확한 검사 방법 안내 바텀시트 (3 슬라이드, swiper)
 *
 * @param {boolean}    open
 * @param {() => void} onDismiss
 */
const BwaInfoSheet = ({ open, onDismiss }) => {
    const swiperRef = useRef(null);
    const [activeIdx, setActiveIdx] = useState(0);

    // 시트가 열릴 때마다 첫 슬라이드로 초기화
    useEffect(() => {
        if (open) {
            setActiveIdx(0);
            // swiper 인스턴스가 mount 직후 곧바로 잡히지 않을 수 있어 다음 tick 으로 미룸
            requestAnimationFrame(() => {
                swiperRef.current?.slideTo(0, 0);
            });
        }
    }, [open]);

    const handleConfirm = useCallback(() => {
        onDismiss?.();
    }, [onDismiss]);

    return (
        <BottomSheetBase
            open={open}
            onDismiss={onDismiss}
            title="정확한 검사 방법을 알려드려요"
            ariaLabel="검사 방법 안내"
            footer={
                <div className={style.footerInner}>
                    <button
                        type="button"
                        className={style.confirmBtn}
                        onClick={handleConfirm}
                    >
                        확인
                    </button>
                </div>
            }
        >
            <Swiper
                modules={[Pagination]}
                pagination={{
                    el: `.${style.pagination}`,
                    clickable: true,
                    bulletClass:       style.dot,
                    bulletActiveClass: style.dotActive,
                }}
                slidesPerView={1}
                spaceBetween={16}
                onSwiper={(s) => { swiperRef.current = s; }}
                onSlideChange={(s) => setActiveIdx(s.activeIndex)}
                className={style.swiper}
            >
                {SLIDES.map((s, i) => (
                    <SwiperSlide key={i} className={style.slide}>
                        <p className={style.text}>{s.text}</p>
                        <img
                            src={s.illust}
                            alt={s.alt}
                            className={style.illust}
                            draggable={false}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className={style.pagination} aria-hidden="true" />

            {/* SR-only 라이브 영역: 슬라이드 변경을 보조기기에 알림 */}
            <span className={style.srOnly} aria-live="polite">
                {`${activeIdx + 1} / ${SLIDES.length}`}
            </span>
        </BottomSheetBase>
    );
};

export default BwaInfoSheet;