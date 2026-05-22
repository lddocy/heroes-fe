const LOGO_MAP: Record<string, string> = {
    두산: "/team-logos/doosan.svg",
    한화: "/team-logos/hanwha.svg",
    KIA: "/team-logos/kia.svg",
    키움: "/team-logos/kiwoom.svg",
    KT: "/team-logos/kt.svg",
    KT위즈: "/team-logos/kt.svg",
    LG: "/team-logos/lg.png",
    롯데: "/team-logos/lotte.svg",
    NC: "/team-logos/nc.svg",
    삼성: "/team-logos/samsung.svg",
    SSG: "/team-logos/ssg.png",
    SSG랜더스: "/team-logos/ssg.svg",
};

export function getTeamLogo(teamName: string): string | null {
    return LOGO_MAP[teamName] ?? null;
}
