import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '智能网联汽车技术专业',
  description: '智能网联汽车技术专业教学资源平台（基于 VitePress 重构）',

  lang: 'zh-CN',

  // 中文文件名在 VitePress 构建时的死链接检查中会因 URL 编码被误判为死链接，
  // 实际运行时链接是正常的，因此在此关闭构建时的死链接检查。
  ignoreDeadLinks: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '课程', link: '/courses/' },
      { text: '教师', link: '/faculty/' },
      { text: '就业', link: '/jobs/' },
      { text: '学生培养', link: '/students/' },
      { text: '人培方案', link: '/training-plan/' },
      { text: '新闻', link: '/news/' },
    ],

    sidebar: {
      '/courses/': [
        {
          text: '课程设置',
          items: [
            { text: '课程概览（2026）', link: '/courses/' },
            { text: '课程（2025）', link: '/courses/course-2025' },
            { text: '课程（2024）', link: '/courses/course-2024' },
            { text: '课程（2023）', link: '/courses/course-2023' },
          ],
        },
      ],

      '/faculty/': [
        {
          text: '师资队伍',
          items: [
            { text: '教师资源', link: '/faculty/' },
            { text: '教材', link: '/faculty/教材' },
            { text: '获奖情况', link: '/faculty/获奖' },
          ],
        },
      ],

      '/jobs/': [
        {
          text: '就业信息',
          items: [
            { text: '就业概览', link: '/jobs/' },
            { text: '智能网联汽车测试员', link: '/jobs/job-1' },
            { text: '智能网联汽车装调运维员', link: '/jobs/job-2' },
            { text: '汽车软件工程师', link: '/jobs/job-3' },
            { text: '汽车软件测试工程师', link: '/jobs/job-4' },
            { text: '新能源电驱软件工程师', link: '/jobs/job-5' },
            { text: '汽车电子工程师', link: '/jobs/job-6' },
            { text: '智能座舱工程师', link: '/jobs/job-7' },
            { text: '数据标注工程师', link: '/jobs/job-8' },
            { text: '车载以太网工程师', link: '/jobs/job-9' },
            { text: '大数据算法分析工程师（车联网方向）', link: '/jobs/job-10' },
            { text: '车联网项目专员', link: '/jobs/job-11' },
            { text: '智能网联汽车运行安全保障人员', link: '/jobs/job-12' },
          ],
        },
      ],

      '/students/': [
        {
          text: '学生培养',
          items: [
            { text: '学生培养概览', link: '/students/' },
            { text: '2026-智能网联631', link: '/students/2026-智能网联631' },
            { text: '2026-智能网联331', link: '/students/2026-智能网联331' },
            { text: '2025-智能网联现场工程师332', link: '/students/2025-智能网联现场工程师332' },
            { text: '2025-智能网联现场工程师331', link: '/students/2025-智能网联现场工程师331' },
            { text: '2024-智能网联现场工程师', link: '/students/2024-智能网联现场工程师' },
            { text: '2024-智能网联331', link: '/students/2024-智能网联331' },
            { text: '2023-智能网联631', link: '/students/2023-智能网联631' },
            { text: '2023-智能网联331', link: '/students/2023-智能网联331' },
            { text: '2022-智能网联631', link: '/students/2022-智能网联631' },
            { text: '2022-智能网联331', link: '/students/2022-智能网联331' },
          ],
        },
      ],

      '/training-plan/': [
        {
          text: '人才培养方案',
          items: [
            { text: '人培方案概览', link: '/training-plan/' },
            { text: '2026级人才培养方案', link: '/training-plan/2026级专业人才培养方案-智能网联汽车技术' },
            { text: '2025级人才培养方案', link: '/training-plan/2025级专业人才培养方案-智能网联汽车技术' },
            { text: '2024级人才培养方案', link: '/training-plan/2024智能网联车培养方案' },
          ],
        },
      ],

      '/news/': [
        {
          text: '新闻动态',
          items: [
            { text: '新闻首页', link: '/news/' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/songyongshun' },
    ],
  },
})
