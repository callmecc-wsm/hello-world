import { ArrowRight, Github, Twitter, Mail, ExternalLink, Code2, Layout, Database } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-cyan-500/30 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tighter">
            Dev<span className="text-cyan-400">.</span>
          </span>
          <div className="flex gap-6 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">关于</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">技能</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">项目</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">联系</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-32">
        {/* Hero Section */}
        <section id="about" className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              你好，我是 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                前端开发者
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed">
              我专注于构建高性能、高颜值的现代 Web 应用程序。
              喜欢探索前沿技术，将复杂的业务逻辑转化为优雅的用户界面。
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-cyan-500 text-zinc-950 font-semibold hover:bg-cyan-400 transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              查看我的作品集
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-white/5 text-zinc-50 font-medium hover:bg-white/10 border border-white/10 transition-all">
              联系我
            </a>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">技能专长</h2>
            <p className="text-zinc-400">我熟练掌握的工具与技术栈</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "前端开发",
                icon: <Layout className="w-6 h-6 text-cyan-400" />,
                skills: ["React", "Vue", "TypeScript", "Tailwind CSS", "Next.js"]
              },
              {
                title: "后端与接口",
                icon: <Database className="w-6 h-6 text-cyan-400" />,
                skills: ["Node.js", "Express", "RESTful API", "GraphQL", "PostgreSQL"]
              },
              {
                title: "工程化与工具",
                icon: <Code2 className="w-6 h-6 text-cyan-400" />,
                skills: ["Git", "Webpack", "Vite", "Docker", "CI/CD"]
              }
            ].map((category, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="text-zinc-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">精选项目</h2>
            <p className="text-zinc-400">近期完成的一些代表性工作</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "AI 智能助手平台",
                desc: "基于 React 和大语言模型开发的对话式 AI 平台，支持多模态输入与流式响应。",
                tags: ["React", "TypeScript", "Zustand", "Tailwind"],
                link: "#"
              },
              {
                title: "现代电商数据看板",
                desc: "为企业级客户定制的销售数据可视化大屏，具有实时数据同步与复杂图表分析功能。",
                tags: ["Vue 3", "ECharts", "Vite", "Pinia"],
                link: "#"
              },
              {
                title: "极简开发者博客",
                desc: "使用 Next.js 构建的静态博客系统，极致的加载速度与 SEO 优化，支持 Markdown 编写。",
                tags: ["Next.js", "MDX", "Vercel", "Framer Motion"],
                link: "#"
              },
              {
                title: "跨平台任务管理 App",
                desc: "一款支持多端同步的效率工具，具备离线访问与拖拽排期功能。",
                tags: ["React Native", "SQLite", "Redux", "Node.js"],
                link: "#"
              }
            ].map((project, idx) => (
              <div key={idx} className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-cyan-500/50 transition-colors">
                <div className="h-full p-8 rounded-[15px] bg-zinc-950 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                      <a href={project.link} className="text-zinc-500 hover:text-cyan-400 transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      {project.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-900 text-zinc-300 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 border-t border-white/5 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">准备好开始新项目了吗？</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              我目前正在寻找新的机会。无论您有项目需求，还是仅仅想打个招呼，我都会尽快回复您！
            </p>
          </div>
          <a href="mailto:hello@example.com" className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-zinc-100 text-zinc-950 font-bold text-lg hover:bg-white hover:scale-105 transition-all">
            <Mail className="mr-2 w-5 h-5" />
            发邮件给我
          </a>
          <div className="flex justify-center gap-6 pt-8">
            <a href="#" className="text-zinc-500 hover:text-cyan-400 transition-colors">
              <Github className="w-6 h-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="#" className="text-zinc-500 hover:text-cyan-400 transition-colors">
              <Twitter className="w-6 h-6" />
              <span className="sr-only">Twitter</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="py-6 text-center text-sm text-zinc-600">
        <p>© {new Date().getFullYear()} 个人主页. All rights reserved.</p>
      </footer>
    </div>
  );
}
