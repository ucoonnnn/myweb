"use client";

import CustomCursor from "./CursorGlow";
import ScrollProgress from "./ScrollProgress";
import BackToTop from "./BackToTop";

export default function GlobalUI() {
    return (
        <>
            <CustomCursor />
            <ScrollProgress />
            <BackToTop />
        </>
    );
}
