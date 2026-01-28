import { MediaController, MediaControlBar, MediaPlayButton, MediaMuteButton, MediaTimeRange, MediaTimeDisplay, MediaFullscreenButton, } from "media-chrome/dist/react";
import React,{ useMemo, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { twMerge } from "tailwind-merge";
const VideoPlayer = () => {
    const [pipIsForceClosed, setPipIsForceClosed] = useState(false);
    const mediaControllerRef = useRef(null);
    const { ref, inView, entry } = useInView({
        threshold: [0, 0.9, 1],
    });
    const isFloating = useMemo(() => {
        var _a;
        const isIntersecting = entry === null || entry === void 0 ? void 0 : entry.isIntersecting;
        const intersectionRatio = (entry === null || entry === void 0 ? void 0 : entry.intersectionRatio) || 0;
        if (isIntersecting && intersectionRatio >= 0.9) {
            setPipIsForceClosed(false);
            return false;
        }
        if (pipIsForceClosed) {
            return false;
        }
        if ((_a = mediaControllerRef.current) === null || _a === void 0 ? void 0 : _a.hasAttribute("mediapaused")) {
            return false;
        }
        return true;
    }, [inView, entry, pipIsForceClosed]);
    const closePip = () => {
        var _a, _b;
        setPipIsForceClosed(true);
        (_b = (_a = mediaControllerRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('video')) === null || _b === void 0 ? void 0 : _b.pause();
    };
    return (
        React.createElement("div", { ref: ref, className: "relative flex aspect-video rounded-xl bg-black" },
        React.createElement(MediaController, { ref: mediaControllerRef, className: twMerge("z-30 aspect-video w-full overflow-clip rounded-xl", isFloating
                ? "animate-videoSticky is-floating fixed bottom-6 right-6 w-[300px]"
                : "animate-videoInline relative") },
            React.createElement("button", { onClick: closePip, className: "absolute right-2 top-2 hidden h-8 w-8 rounded-md bg-black px-2 [.is-floating_&]:block" },
                React.createElement("svg", { viewBox: "0 0 512 512", className: "h-4 w-4 fill-white" },
                    React.createElement("path", { d: "M443.6 387.1 312.4 255.4l131.5-130c5.4-5.4 5.4-14.2 0-19.6l-37.4-37.6c-2.6-2.6-6.1-4-9.8-4-3.7 0-7.2 1.5-9.8 4L256 197.8 124.9 68.3c-2.6-2.6-6.1-4-9.8-4-3.7 0-7.2 1.5-9.8 4L68 105.9c-5.4 5.4-5.4 14.2 0 19.6l131.5 130L68.4 387.1c-2.6 2.6-4.1 6.1-4.1 9.8 0 3.7 1.4 7.2 4.1 9.8l37.4 37.6c2.7 2.7 6.2 4.1 9.8 4.1 3.5 0 7.1-1.3 9.8-4.1L256 313.1l130.7 131.1c2.7 2.7 6.2 4.1 9.8 4.1 3.5 0 7.1-1.3 9.8-4.1l37.4-37.6c2.6-2.6 4.1-6.1 4.1-9.8-.1-3.6-1.6-7.1-4.2-9.7z" })),
                React.createElement("span", { className: "sr-only " }, "Close picture in picture")),
            React.createElement("video", { slot: "media", src: "/src/images/y2mate.com - Ce qui fait de vous UN BON COACH en musculation_1440p.mp4" }),
            React.createElement(MediaControlBar, null,
                React.createElement(MediaPlayButton, null),
                React.createElement(MediaMuteButton, null),
                React.createElement(MediaTimeRange, null),
                React.createElement(MediaTimeDisplay, null),
                React.createElement(MediaFullscreenButton, null)))));
};
export default VideoPlayer;