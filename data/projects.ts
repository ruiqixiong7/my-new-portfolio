export interface Project {
  id: string;
  title: string;
  // 1. 这里已经加上了 'Visual Art'，同时补全了原本可能遗漏的分类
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
    description: "A VR balance and exploration game built in Unity, focusing on spatial perception and gaze control in a weightless cosmic environment.",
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
    description: "An evolving field of digital film soup, where the smallest fragments of memory are dissolved, accumulated, and continuously reconfigured.",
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
    description: "The player acts as a pseudo-human creator working under the orders of a factory manager. The manager constantly emphasizes efficiency and integration into society, but never explains where the pseudo-humans will be sent or what roles they will undertake. The manufacturing process is presented step by step, with each action rationalized as a necessary procedure. As production continues, the player gradually realizes that their role is not simply that of a manufacturer, but something closer to an executioner. The project explores obedience, industrialized violence, artificial identity, and the normalization of morally questionable systems.",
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
    description: "A Living Index of Algorithmic Amplification. Gossip Garden visualises the economic logic of online scandal. On social media, gossip is not simply casual conversation — it becomes a measurable and monetised asset optimized by platforms. By extracting live public data associated with toxic keywords, the system computes a real-time Gossip Index that feeds a generative ASCII botanical ecosystem. As toxicity accumulates, the plants become sharper and begin to mutate, questioning whether digital toxicity is primarily a human failure or the result of systemic optimization.",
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
    description: "Residual Signal is an interactive audiovisual installation exploring digital overstimulation, fragmented attention and cognitive overload. A webcam detects the presence of the viewer through TouchDesigner, converting physical presence into a binary signal that is transmitted to a Three.js environment through WebSocket. When a viewer enters the installation, the digital environment becomes active through animated neurons, reflective objects, video textures, spatial grids and glitch-based distortion. The work treats attention as an unstable interface between the human body and an increasingly saturated digital environment.",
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
    description: "Tipping Point is an interactive web-based artwork investigating how subtle social cues, peer expectations and environmental contexts influence individual behaviour over time. Rather than presenting peer pressure as an immediate external force, the project visualises it as a process of hidden accumulation. Autonomous agents gradually respond to social feedback and move toward collective formations. When accumulated pressure reaches a critical threshold, the system collapses into high-frequency movement, spatial distortion and glitch, transforming an apparently stable social environment into an unstable collective state.",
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
    description: "Nameless Current is a networked interactive artwork exploring the act of creating absence within continuous flows of information. A horizontally drifting field of ASCII characters forms a metaphor for contemporary information streams. Rather than generating more content, users interrupt and displace the flow, producing temporary voids that slowly dissolve back into the system. Multiple participants can reshape the same information landscape in real time, turning absence itself into a shared form of interaction.",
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
    description: "ROMANCE SIGNAL is a Chinese interactive narrative game staged entirely within a simulated computer desktop. A mysterious stranger who claims to know the player's past suddenly appears on screen and invites them on a midnight date. Through conversations, archived messages, photographs and music, the player decides what to believe, which memories to uncover and when to disconnect. The experience combines romance, digital intimacy and psychological uncertainty, with player choices leading toward multiple endings.",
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
    category: "Coding Arts",
    tags: ["Creative Coding", "Interactive Media", "Digital Art"],
    year: "2026",
    thumbnail: "/images/soft-collapse-1.png",
    description: "An experimental digital work exploring instability, fragmentation and soft forms of collapse.",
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
    // 建议这里换成你真实的缩略图路径
    thumbnail: "/images/castle-thumb.jpg", 
    description: "本作品是一次现代与古典音乐的交响碰撞。以音乐为底层逻辑，运用 AI 图像生成与 TouchDesigner 实时交互技术，将声波转化为动态视觉。现场辅以舞者的肢体演绎，光影与舞步交织,构建出一个声、画、舞合一的沉浸式空间氛围,探讨听觉与视觉的边界.This project explores a dynamic collision between modern and classical music. Driven by the musical composition, it utilizes AI generation and TouchDesigner to transform soundwaves into real-time dynamic visuals. Complemented by live dancer performances, the intertwining of light, shadow, and movement constructs an immersive spatial atmosphere, blurring the boundaries between auditory and visual perception.",
    externalUrl: "https://www.youtube.com/embed/Te2JFbdhFaM?autoplay=1&mute=1",
    mainMedia: [
      { type: "video", url: "/videos/castle vj.mp4" },
      // ⚠️ 注意：因为你的详情页组件必须读取图片，建议在这加一张你的视频截图或封面，否则可能报错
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
    // =====================================================
  // ECHOS OF IRRETRIEVABLE SPACES
  // =====================================================
  {
    id: "echos-of-irretrievable-spaces",
    title: "Echos of Irretrievable Spaces",
    category: "Visual Art",
    tags: ["Immersive", "Soundscape", "Installation"],
    year: "2024",
    thumbnail: "/images/box1.jpg",
    description: "An immersive spatial experience exploring the boundaries of sound and vision.",
    externalUrl: "https://www.youtube.com/embed/3GMP8ZMdXg8?autoplay=1&mute=1", // 👈 换成你的链接
    externalUrlText: "WATCH ON YOUTUBE",
    mainMedia: [
      { type: "image", url: "/images/box1.jpg" },
      { type: "image", url: "/images/box2.jpg" },
      { type: "image", url: "/images/box3.jpg" },
      { type: "image", url: "/images/box4.jpg" },
      // 如果你确定这里要加视频，以后再慢慢把 type: "video" 加回来
    ]
  },

  // =====================================================
  // SELF DISSOCIATION
  // =====================================================
  {
    id: "self-dissociation",
    title: "Self Dissociation",
    category: "Visual Art",
    tags: ["Experimental", "Visual Art"],
    year: "2024",
    thumbnail: "/images/head1.jpg",
    description: "A visual exploration of internal fragmentation and identity.",
    externalUrl: "https://www.youtube.com/embed/gco89FV0mCs?autoplay=1&mute=1",
    mainMedia: [
      { type: "image", url: "/images/head1.jpg" },
      { type: "image", url: "/images/head2.jpg" },
      { type: "image", url: "/images/head3.jpg" },
      { type: "image", url: "/images/head4.jpg" },
      // 如果你要加视频，请确认文件名无误，用下面这行：
      
    ]
  },

  // =====================================================
  // HEAR THE GRAFFITI CITY
  // =====================================================
  {
    id: "hear-the-graffiti-city",
    title: "Hear the Graffiti City",
    category: "Visual Art",
    tags: ["Urban", "Interactive"],
    year: "2024",
    thumbnail: "/images/city1.jpg",
    description: "An interactive exploration of urban visual noise and graffiti culture.",
    externalUrl: "https://www.youtube.com/embed/9PNvE-8JuWY?autoplay=1&mute=1",
    externalUrlText: "WATCH ON YOUTUBE",
    mainMedia: [
      { type: "image", url: "/images/city1.jpg" },
      { type: "image", url: "/images/city2.jpg" },
      { type: "image", url: "/images/city3.jpg" },
      { type: "image", url: "/images/city4.jpg" },
    ]
  },

]; // 保持这个结尾