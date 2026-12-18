import type { UserThemeConfig } from 'valaxy-theme-yun'
import { defineValaxyConfig } from 'valaxy'
import type { ThemeUserConfig } from 'valaxy-theme-sakura'
import { addonBangumi } from 'valaxy-addon-bangumi'
import { addonAbbrlink } from 'valaxy-addon-abbrlink'
import { addonMoments } from 'valaxy-addon-moments'
// add icons what you will need
const safelist = [
  'i-ri-home-line',
]

/**
 * User Config
 */
export default defineValaxyConfig<UserThemeConfig>({
  addons: [
    addonBangumi({
      api: 'https://your-bangumi-api.example.com',
      bilibiliUid: '1579790',
      bgmEnabled: false,
    }), 
    addonAbbrlink(),  
    addonMoments({
      title: '小动态',
      description: '值得记录的日常',
    }),
  ],
  // site config see site.config.ts

  theme: "sakura",

  themeConfig: {
    banner: {
      enable: true,
      title: '超级棒棒糖',
    },

    pages: [
      {
        name: '我的小伙伴们',
        url: '/links/',
        icon: 'i-ri-genderless-line',
        color: 'dodgerblue',
      },
      {
        name: '喜欢的女孩子',
        url: '/girls/',
        icon: 'i-ri-women-line',
        color: 'hotpink',
      },
    ],

    footer: {
      since: 2016,
      beian: {
        enable: true,
        icp: '苏ICP备17038157号',
        police: '苏公网安备xxxxxx号',
      },
    },
  },

  unocss: { safelist },
})
