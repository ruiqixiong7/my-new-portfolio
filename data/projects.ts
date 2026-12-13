export interface Project {
  id: string;
  title: string;
  category: 'Coding Arts' | 'Game' | 'AIGC' | 'UIUX' | 'Brand Design' | 'Visual Art';
  tags: string[];
  year: string;
  thumbnail: string;
  hoverVideo?: string;
  description: string;
  githubUrl?: string;
  externalUrl?: string;
  externalUrlText?: string;
  mainMedia: {
    type: 'image' | 'video';
    url: string;
  }[];
}

export const projectsData: Project[] = [
  {
    id: "the-cosmic-courier",
    title: "The Cosmic Courier",
    category: "Game",
    tags: ["Unity 3D", "Space Exploration", "Sci-Fi"],
    year: "2026",
    thumbnail: "/images/scene1.png",
    description: "A VR balance and exploration game built in Unity, focusing on spatial perception and gaze control in a weightless cosmic environment.\n\n一款在 Unity 中构建的 VR 平衡与探索游戏，聚焦于失重宇宙环境中的空间感知与视线控制。",
    mainMedia: [
      { type: "video", url: "/videos/cosmic-gameplay.mp4" },
      { type: "image", url: "/images/scene1.png" },
      { type: "image", url: "/images/scene2.png" },
      { type: "image", url: "/images/scene3.png" },
      { type: "image", url: "/images/scene4.png" },
      { type: "image", url: "/images/scene5.png" },
    ]
  },
  {
    id: "film-soup",
    title: "FILM SOUP",
    category: "Coding Arts",
    tags: ["TouchDesigner", "Creative Coding", "Digital Archive", "Memory Reconstruction"],
    year: "2025",
    thumbnail: "/images/filmsoup-thumb.png",
    description: "An evolving field of digital film soup, where the smallest fragments of memory are dissolved, accumulated, and continuously reconfigured.\n\n一个不断演化的数字胶片汤场域，记忆的最小碎片在此被溶解、累积并持续重组。",
    mainMedia: [
      { type: "video", url: "/videos/filmsoup-video.mp4" },
      { type: "image", url: "/images/filmsoup-1.jpg" },
      { type: "image", url: "/images/filmsoup-2.jpg" },
      { type: "image", url: "/images/filmsoup-3.jpg" },
      { type: "image", url: "/images/filmsoup-4.jpg" },
      { type: "image", url: "/images/filmsoup-5.png" },
      { type: "image", url: "/images/filmsoup-6.png" },
    ]
  },
  {
    id: "fake-human-manufacturing-factory",
    title: "Fake Human Manufacturing Factory",
    category: "Game",
    tags: ["Unity 3D", "Dystopian Simulation", "Narrative Design", "Interactive Art"],
    year: "2026",
    thumbnail: "/images/fake1.jpg",
    description: "The player acts as a pseudo-human creator working under the orders of a factory manager. The manager constantly emphasizes efficiency and integration into society, but never explains where the pseudo-humans will be sent or what roles they will undertake. The manufacturing process is presented step by step, with each action rationalized as a necessary procedure. As production continues, the player gradually realizes that their role is not simply that of a manufacturer, but something closer to an executioner. The project explores obedience, industrialized violence, artificial identity, and the normalization of morally questionable systems.\n\n玩家扮演一名在工厂经理命令下工作的伪人类制造者。经理不断强调效率与社会融合，却从不解释这些伪人类将被送往何处、承担何种角色。制造过程被逐步呈现，每一个动作都被合理化为必要的程序。随着生产的持续，玩家逐渐意识到自己的角色并非简单的制造者，而更接近于一名行刑者。本项目探讨服从、工业化暴力、人造身份以及道德可疑系统的正常化。",
    mainMedia: [
      { type: "video", url: "/videos/Fake Human.mp4" },
      { type: "image", url: "/images/fake1.jpg" },
      { type: "image", url: "/images/fake2.jpg" },
      { type: "image", url: "/images/fake3.jpg" },
      { type: "image", url: "/images/fake4.jpg" },
      { type: "image", url: "/images/fake5.jpg" },
    ]
  },
  {
    id: "gossip-garden",
    title: "Gossip Garden",
    category: "Coding Arts",
    tags: ["p5.js", "Node.js", "Generative Art", "Algorithmic Critique"],
    year: "2026",
    thumbnail: "/images/gossip-thumb.png",
    description: "A Living Index of Algorithmic Amplification. Gossip Garden visualises the economic logic of online scandal. On social media, gossip is not simply casual conversation — it becomes a measurable and monetised asset optimized by platforms. By extracting live public data associated with toxic keywords, the system computes a real-time Gossip Index that feeds a generative ASCII botanical ecosystem. As toxicity accumulates, the plants become sharper and begin to mutate, questioning whether digital toxicity is primarily a human failure or the result of systemic optimization.\n\n算法放大的活体索引。Gossip Garden 将网络丑闻的经济逻辑可视化。在社交媒体上，八卦不仅仅是随意的闲谈——它成为一种可量化、可货币化的资产，被平台不断优化。通过提取与毒性关键词相关的实时公开数据，系统计算出一个实时的八卦指数，喂养一个生成式的 ASCII 植物生态系统。随着毒性的累积，植物变得更加尖锐并开始变异，由此发问：数字毒性主要是人类的失败，还是系统优化的结果？",
    externalUrl: "https://gossip-garden-new-1.onrender.com/",
    externalUrlText: "LAUNCH PROJECT",
    mainMedia: [
      { type: "video", url: "/videos/gossip-garden.mp4" },
      { type: "image", url: "/images/gossip-thumb.png" },
    ]
  },
  {
    id: "residual-signal",
    title: "Residual Signal",
    category: "Coding Arts",
    tags: ["TouchDesigner", "Three.js", "WebSocket", "Interactive Installation"],
    year: "2026",
    thumbnail: "/images/Residualsignal1.jpg",
    description: "Residual Signal is an interactive audiovisual installation exploring digital overstimulation, fragmented attention and cognitive overload. A webcam detects the presence of the viewer through TouchDesigner, converting physical presence into a binary signal that is transmitted to a Three.js environment through WebSocket. When a viewer enters the installation, the digital environment becomes active through animated neurons, reflective objects, video textures, spatial grids and glitch-based distortion. The work treats attention as an unstable interface between the human body and an increasingly saturated digital environment.\n\nResidual Signal 是一件互动视听装置，探讨数字过度刺激、注意力碎片化与认知过载。摄像头通过 TouchDesigner 检测观看者的存在，将物理在场转化为二进制信号，并通过 WebSocket 传输至 Three.js 环境。当观看者进入装置时，数字环境通过动画神经元、反射物体、视频纹理、空间网格和故障失真而变得活跃。作品将注意力视为人体与日益饱和的数字环境之间一个不稳定的界面。",
    githubUrl: "https://github.com/ruiqixiong7/Residual-Signal",
    mainMedia: [
      { type: "video", url: "/videos/Residual-Signal.mp4" },
      { type: "image", url: "/images/Residualsignal1.jpg" },
      { type: "image", url: "/images/Residualsignal2.jpg" },
      { type: "image", url: "/images/Residualsignal3.jpg" },
      { type: "image", url: "/images/Residualsignal4.jpg" },
    ]
  },
  {
    id: "tipping-point",
    title: "Tipping Point",
    category: "Coding Arts",
    tags: ["p5.js", "Agent Simulation", "Interactive Art", "Social Behaviour"],
    year: "2026",
    thumbnail: "/images/tippingpoint1.png",
    description: "Tipping Point is an interactive web-based artwork investigating how subtle social cues, peer expectations and environmental contexts influence individual behaviour over time. Rather than presenting peer pressure as an immediate external force, the project visualises it as a process of hidden accumulation. Autonomous agents gradually respond to social feedback and move toward collective formations. When accumulated pressure reaches a critical threshold, the system collapses into high-frequency movement, spatial distortion and glitch, transforming an apparently stable social environment into an unstable collective state.\n\nTipping Point 是一件基于网络的互动艺术作品，探讨微妙的社会线索、同伴期望与环境语境如何随时间影响个体行为。作品并非将同伴压力呈现为即时的外部力量，而是将其可视化为一种隐性累积的过程。自主代理逐渐响应社会反馈，并向集体形态移动。当累积的压力达到临界阈值时，系统崩溃为高频运动、空间失真和故障，将一个看似稳定的社会环境转变为一个不稳定的集体状态。",
    githubUrl: "https://github.com/ruiqixiong7/Tipping-Point",
    mainMedia: [
      { type: "video", url: "/videos/TIPPING POINT.mp4" },
      { type: "image", url: "/images/tippingpoint1.png" },
      { type: "image", url: "/images/tippingpoint2.png" },
      { type: "image", url: "/images/tippingpoint3.png" },
    ]
  },
  {
    id: "nameless-current",
    title: "Nameless Current",
    category: "Coding Arts",
    tags: ["p5.js", "Node.js", "Socket.IO", "Networked Art"],
    year: "2026",
    thumbnail: "/images/namelesscurrent1.png",
    description: "Nameless Current is a networked interactive artwork exploring the act of creating absence within continuous flows of information. A horizontally drifting field of ASCII characters forms a metaphor for contemporary information streams. Rather than generating more content, users interrupt and displace the flow, producing temporary voids that slowly dissolve back into the system. Multiple participants can reshape the same information landscape in real time, turning absence itself into a shared form of interaction.\n\nNameless Current 是一件网络互动艺术作品，探讨在不断流动的信息流中创造“缺席”的行为。一个水平漂移的 ASCII 字符场构成了当代信息流的隐喻。用户并非生成更多内容，而是打断和置换流动，产生临时性的空洞，这些空洞会缓慢地消融回系统之中。多位参与者可以实时重塑同一片信息景观，将缺席本身转化为一种共享的互动形式。",
    githubUrl: "https://github.com/ruiqixiong7/Nameless-Current",
    externalUrl: "https://nameless-current.onrender.com",
    externalUrlText: "OPEN LIVE PROJECT",
    mainMedia: [
      { type: "video", url: "/videos/namelesscurrent.mp4" },
      { type: "image", url: "/images/namelesscurrent1.png" },
      { type: "image", url: "/images/namelesscurrent2.png" },
      { type: "image", url: "/images/namelesscurrent3.png" },
      { type: "image", url: "/images/namelesscurrent4.png" },
      { type: "image", url: "/images/namelesscurrent5.png" },
    ]
  },
  {
    id: "romance-signal",
    title: "ROMANCE SIGNAL",
    category: "Game",
    tags: ["p5.js", "Interactive Narrative", "Cyberpunk", "Romance Game"],
    year: "2026",
    thumbnail: "/images/romance-signal-1.png",
    description: "ROMANCE SIGNAL is a Chinese interactive narrative game staged entirely within a simulated computer desktop. A mysterious stranger who claims to know the player's past suddenly appears on screen and invites them on a midnight date. Through conversations, archived messages, photographs and music, the player decides what to believe, which memories to uncover and when to disconnect. The experience combines romance, digital intimacy and psychological uncertainty, with player choices leading toward multiple endings.\n\nROMANCE SIGNAL 是一款完全在一个模拟电脑桌面内展开的中文互动叙事游戏。一位自称认识玩家过去的神秘陌生人突然出现在屏幕上，邀请玩家共赴一场午夜约会。通过对话、存档信息、照片和音乐，玩家决定相信什么、挖掘哪些记忆，以及何时断开连接。该体验融合了浪漫、数字亲密与心理不确定性，玩家的选择将导向多个结局。",
    githubUrl: "https://github.com/ruiqixiong7/Romance-Signal",
    mainMedia: [
      { type: "video", url: "/videos/ROMANCESIGNAL.mp4" },
      { type: "image", url: "/images/romance-signal-1.png" },
      { type: "image", url: "/images/romance-signal-2.png" },
      { type: "image", url: "/images/romance-signal-3.png" },
      { type: "image", url: "/images/romance-signal-4.png" },
    ]
  },
  {
    id: "soft-collapse",
    title: "Soft Collapse",
    category: "Game", // 👈 根据你的要求，这里已经改为了 Game
    tags: ["Creative Coding", "Interactive Media", "Digital Art"],
    year: "2026",
    thumbnail: "/images/soft-collapse-1.png",
    description: "An experimental digital work exploring instability, fragmentation and soft forms of collapse.\n\n一件探索不稳定性、碎片化以及柔软坍塌形态的实验性数字作品。",
    mainMedia: [
      { type: "video", url: "/videos/Soft Collapse.mp4" },
      { type: "image", url: "/images/soft-collapse-1.png" },
      { type: "image", url: "/images/soft-collapse-2.png" },
      { type: "image", url: "/images/soft-collapse-3.png" },
      { type: "image", url: "/images/soft-collapse-4.png" },
      { type: "image", url: "/images/soft-collapse-5.png" },
      { type: "image", url: "/images/soft-collapse-6.png" },
      { type: "image", url: "/images/soft-collapse-7.png" },
      { type: "image", url: "/images/soft-collapse-8.png" },
      { type: "image", url: "/images/soft-collapse-9.png" },
      { type: "image", url: "/images/soft-collapse-10.png" },
      { type: "image", url: "/images/soft-collapse-11.png" },
    ]
  },
  {
    id: "castle",
    title: "Castle",
    category: "Visual Art",
    tags: ["performance art", "Digital Art"],
    year: "2024",
    thumbnail: "/images/castle-thumb.jpg",
    description: "This project explores a dynamic collision between modern and classical music. Driven by the musical composition, it utilizes AI generation and TouchDesigner to transform soundwaves into real-time dynamic visuals. Complemented by live dancer performances, the intertwining of light, shadow, and movement constructs an immersive spatial atmosphere, blurring the boundaries between auditory and visual perception.\n\n本作品是一次现代与古典音乐的交响碰撞。以音乐为底层逻辑，运用 AI 图像生成与 TouchDesigner 实时交互技术，将声波转化为动态视觉。现场辅以舞者的肢体演绎，光影与舞步交织，构建出一个声、画、舞合一的沉浸式空间氛围，探讨听觉与视觉的边界。",
    externalUrl: "https://www.youtube.com/embed/Te2JFbdhFaM?autoplay=1&mute=1",
    mainMedia: [
      { type: "image", url: "/images/castle-thumb.jpg" },
      { type: "image", url: "/images/castle1.jpg" },
      { type: "image", url: "/images/castle2.jpg" },
      { type: "image", url: "/images/castle3.jpg" },
      { type: "image", url: "/images/castle4.jpg" },
      { type: "video", url: "/videos/c1.mov" },
      { type: "video", url: "/videos/c2.mov" },
      { type: "video", url: "/videos/c3.mov" },
      { type: "video", url: "/videos/c4.mov" },
      { type: "video", url: "/videos/c5.mov" },
      { type: "video", url: "/videos/c6.mov" },
    ]
  },
  {
    id: "echos-of-irretrievable-spaces",
    title: "Echos of Irretrievable Spaces",
    category: "Visual Art",
    tags: ["Immersive", "Soundscape", "Installation"],
    year: "2024",
    thumbnail: "/images/box1.jpg",
    description: "An immersive spatial experience exploring the boundaries of sound and vision.\n\n一场探索声音与视觉边界的沉浸式空间体验。",
    externalUrl: "https://www.youtube.com/embed/3GMP8ZMdXg8?autoplay=1&mute=1",
    externalUrlText: "WATCH ON YOUTUBE",
    mainMedia: [
      { type: "image", url: "/images/box1.jpg" },
      { type: "image", url: "/images/box2.jpg" },
      { type: "image", url: "/images/box3.jpg" },
      { type: "image", url: "/images/box4.jpg" },
    ]
  },
  {
    id: "self-dissociation",
    title: "Self Dissociation",
    category: "Visual Art",
    tags: ["Experimental", "Visual Art"],
    year: "2024",
    thumbnail: "/images/head1.jpg",
    description: "A visual exploration of internal fragmentation and identity.\n\n一场对内在碎片化与身份认同的视觉探索。",
    externalUrl: "https://www.youtube.com/embed/gco89FV0mCs?autoplay=1&mute=1",
    mainMedia: [
      { type: "image", url: "/images/head1.jpg" },
      { type: "image", url: "/images/head2.jpg" },
      { type: "image", url: "/images/head3.jpg" },
      { type: "image", url: "/images/head4.jpg" },
    ]
  },
  {
    id: "hear-the-graffiti-city",
    title: "Hear the Graffiti City",
    category: "Visual Art",
    tags: ["Urban", "Interactive"],
    year: "2024",
    thumbnail: "/images/city1.jpg",
    description: "An interactive exploration of urban visual noise and graffiti culture.\n\n一场对城市视觉噪音与涂鸦文化的互动探索。",
    externalUrl: "https://www.youtube.com/embed/9PNvE-8JuWY?autoplay=1&mute=1",
    externalUrlText: "WATCH ON YOUTUBE",
    mainMedia: [
      { type: "image", url: "/images/city1.jpg" },
      { type: "image", url: "/images/city2.jpg" },
      { type: "image", url: "/images/city3.jpg" },
      { type: "image", url: "/images/city4.jpg" },
    ]
  },
];