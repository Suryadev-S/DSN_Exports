'use client'

import { cn } from "@/lib/utils";
import { AnimatedBeam } from "./ui/animated-beam"
import { useRef } from "react";
import { Building2, CheckCircle2, Factory, Package, User } from "lucide-react";

const Circle = ({ className, children, ref }: { className?: string; children?: React.ReactNode, ref: React.Ref<HTMLDivElement> }) => {
    return (
        <div
            ref={ref}
            className={cn(
                "z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
                className
            )}
        >
            {children}
        </div>
    )
}

const Beam = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const userRef = useRef<HTMLDivElement>(null);
    const businessRef = useRef<HTMLDivElement>(null);
    const factoryRef = useRef<HTMLDivElement>(null);
    const packageRef = useRef<HTMLDivElement>(null);
    const checkRef = useRef<HTMLDivElement>(null);
    return (
        <div
            className="relative flex w-full items-center justify-center overflow-hidden p-10"
            ref={containerRef}
        >
            <div className="flex size-full max-w-lg flex-row items-stretch justify-between gap-10">
                <div className="flex flex-col justify-center gap-5">
                    <Circle ref={userRef}>
                        <User />
                    </Circle>
                    <Circle ref={businessRef}>
                        <Building2 />
                    </Circle>
                    <Circle ref={factoryRef}>
                        <Factory />
                    </Circle>
                </div>
                <div className="flex flex-col justify-center">
                    <Circle ref={packageRef}>
                        <Package />
                    </Circle>
                </div>
                <div className="flex flex-col justify-center">
                    <Circle ref={checkRef}>
                        <CheckCircle2 />
                    </Circle>
                </div>
            </div>
            <AnimatedBeam
                duration={3}
                containerRef={containerRef}
                fromRef={userRef}
                toRef={packageRef}
            />
            <AnimatedBeam
                duration={3}
                containerRef={containerRef}
                fromRef={businessRef}
                toRef={packageRef}
            />
            <AnimatedBeam
                duration={3}
                containerRef={containerRef}
                fromRef={factoryRef}
                toRef={packageRef}
            />
            <AnimatedBeam
                duration={3}
                containerRef={containerRef}
                fromRef={packageRef}
                toRef={checkRef}
            />
        </div>
    )
}

export default Beam;