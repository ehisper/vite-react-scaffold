import iconChainBase from "@images/common/iconChainBase.png";
import iconDataSourceX from "@images/common/iconDataSourceX.png";
import iconDataSourceTiktok from "@images/common/iconDataSourceTiktok.png";
import iconDataSourceGithub from "@images/common/iconDataSourceGithub.png";
import iconDataSourceLuma from "@images/common/iconDataSourceLuma.png";
import iconDataSourceSpotify from "@images/common/iconDataSourceSpotify.png";
import iconMediaX from "@images/common/iconMediaX.svg";
import iconMediaDiscord from "@images/common/iconMediaDiscord.svg";
import iconMediaTg from "@images/common/iconMediaTg.svg";
export const chainMetaInfos = {
  84532: {
    id: 84532,
    icon: iconChainBase,
  },
  8453: {
    id: 8453,
    icon: iconChainBase,
  },
};
export const EXTENSIONVERSION = "0.3.40";
export const EXTENSIONDOWNLOADLINK =
  "https://chromewebstore.google.com/detail/primus/oeiomhmbaapihbilkfkhmlajkeegnjhe";
export const DOCLINK = "https://docs.primuslabs.xyz/primus-network/alphanet-tutorials";

export const MEDIALIST = [
  { id: "x", link: "https://x.com/primus_labs", icon: iconMediaX },
  {
    id: "tg",
    link: "https://t.me/primuslabs",
    icon: iconMediaTg,
  },
  {
    id: "discord",
    link: "https://discord.com/invite/pdrNxRrApX",
    icon: iconMediaDiscord,
  },
];
export const TEMPLATELIST = [
  {
    templateId: "2e3160ae-8b1e-45e3-8c59-426366278b9d",
    sourceName: "X",
    sourceIcon: iconDataSourceX,
    desc: "Verify your account username",
  },
  {
    templateId: "2b22c9f8-686d-4482-a0cf-c9c43c1181ad",
    sourceName: "TikTok",
    sourceIcon: iconDataSourceTiktok,
    desc: "Verify your account username",
  },
  {
    templateId: "38396d71-242d-49da-a1aa-0affc3f70eaf",
    sourceName: "Github",
    sourceIcon: iconDataSourceGithub,
    desc: "Verify your account username",
  },
  // {
  //   templateId: "94a214f4-c6bc-4186-bb39-cd2da2b95819",
  //   sourceName: "Luma",
  //   sourceIcon: iconDataSourceLuma,
  //   desc: "Verify your account ID",
  // },
  {
    templateId: "1bfd0a5c-185b-4e3e-b6ec-565232899005",
    sourceName: "Luma",
    sourceIcon: iconDataSourceLuma,
    desc: "Verify your account email",
  },
  {
    templateId: "be6b4aaa-cc05-431e-b304-75e99a4868fc",
    sourceName: "Spotify",
    sourceIcon: iconDataSourceSpotify,
    desc: "Verify your account ID",
  },
];
export const REQUESTTIMEOUT = 10000;
