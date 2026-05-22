import { Icon } from "@iconify/react";
import { colors } from "../lib/colors";

interface FanCardProps {
    icon: string;
    title: string;
    description: string;
    actionLabel: string;
    href?: string;
    disabled?: boolean;
    badge?: string;
}

function FanCard({
    icon,
    title,
    description,
    actionLabel,
    href,
    disabled,
    badge,
}: FanCardProps) {
    return (
        <div
            className="rounded-2xl p-5"
            style={{ border: `1px solid ${colors.bg.border}` }}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                            backgroundColor: disabled
                                ? colors.bg.elevated
                                : `${colors.brand.accent}15`,
                        }}
                    >
                        <Icon
                            icon={icon}
                            className="text-xl"
                            style={{
                                color: disabled
                                    ? colors.text.muted
                                    : colors.brand.accent,
                            }}
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <p
                                className="text-sm font-bold"
                                style={{ color: colors.text.primary }}
                            >
                                {title}
                            </p>
                            {badge && (
                                <span
                                    className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                                    style={{
                                        backgroundColor: colors.bg.elevated,
                                        color: colors.text.muted,
                                    }}
                                >
                                    {badge}
                                </span>
                            )}
                        </div>
                        <p
                            className="text-xs mt-0.5"
                            style={{ color: colors.text.muted }}
                        >
                            {description}
                        </p>
                    </div>
                </div>
            </div>
            {href ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity active:opacity-70"
                    style={{
                        backgroundColor: colors.brand.accent,
                        color: "#fff",
                    }}
                >
                    {actionLabel}
                    <Icon icon="mdi:open-in-new" className="text-sm" />
                </a>
            ) : (
                <button
                    disabled
                    className="w-full py-2.5 rounded-xl text-sm font-semibold cursor-not-allowed"
                    style={{
                        backgroundColor: colors.bg.elevated,
                        color: colors.text.muted,
                    }}
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default function FanPage() {
    return (
        <div className="pb-4 px-4 pt-4 flex flex-col gap-3">
            <FanCard
                icon="mdi:ticket-outline"
                title="티켓팅"
                description="인터파크에서 바로 경기 티켓 예매"
                actionLabel="nol티켓 바로가기"
                href="https://ticket.interpark.com/Contents/Sports/GoodsInfo?SportsCode=07001&TeamCode=PB003"
            />

            <FanCard
                icon="mdi:shopping-outline"
                title="히어로즈샵"
                description="공식 유니폼, 굿즈 구매"
                actionLabel="히어로즈샵 바로가기"
                href="https://nolmdshop.com/category/%ED%82%A4%EC%9B%80%ED%9E%88%EC%96%B4%EB%A1%9C%EC%A6%88/29/"
            />

            <FanCard
                icon="mdi:instagram"
                title="인스타그램"
                description="@kiwoomheroes 공식 계정 피드"
                actionLabel="준비 중"
                disabled
                badge="COMING SOON"
            />
        </div>
    );
}
