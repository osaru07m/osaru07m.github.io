"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * サイト共通のGSAPアニメーション。
 * - [data-hero]: ページ表示直後に順番にフェードイン（ヒーロー用）
 * - [data-reveal]: スクロールで画面に入ったらフェードイン
 * - [data-reveal-group]: 子要素を少しずつずらしてフェードイン（一覧用）
 * OSの「視差効果を減らす」設定が有効なときはアニメーションしない。
 */
export default function GsapEffects() {
    const pathname = usePathname();

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const ctx = gsap.context(() => {
            const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");
            if (heroItems.length > 0) {
                gsap.fromTo(
                    heroItems,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        stagger: 0.12,
                        overwrite: true
                    }
                );
            }

            gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
                gsap.fromTo(
                    el,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.7,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 88%",
                            once: true
                        }
                    }
                );
            });

            gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((el) => {
                gsap.fromTo(
                    el.children,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power3.out",
                        stagger: 0.08,
                        scrollTrigger: {
                            trigger: el,
                            start: "top 88%",
                            once: true
                        }
                    }
                );
            });
        });

        // 画像などの読み込み完了後にトリガー位置を再計算する
        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);

        return () => {
            window.removeEventListener("load", onLoad);
            ctx.revert();
        };
    }, [pathname]);

    return null;
}
