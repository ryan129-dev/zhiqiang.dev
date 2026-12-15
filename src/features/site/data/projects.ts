import { siteConfig } from "@/config/site"

export const selectedProjects = [
  {
    id: "rc-boat-arena",
    name: "晴湾",
    subtitle: "Sunny Cove",
    image: "/images/projects/sunny-cove.webp",
    alt: "晴湾里巡游的木制游艇与水面倒影",
    description: "跟着 Riva Aquarama 巡游，看尾浪打散倒影。切到日落，暂停画面，再拖动镜头环看船身。",
    href: "https://rc-boat-arena.vercel.app/",
    action: "进入晴湾",
    source: siteConfig.author.github + "/rc-boat-arena",
    stack: ["Three.js", "WebGL 2", "GLSL"],
  },
]
