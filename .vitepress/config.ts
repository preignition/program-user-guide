import { defineConfig } from 'vitepress'
import { getNav as getRootNav } from './getNav.ts'
import { getSidebar } from './getSidebar.ts'
import { getSocialLinks } from './getSocialLinks.ts'



// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Accessible Data Documentation",
  description: "Documentation for Accessible Data applications",
  // assetsDir: 'assets',
  srcExclude: ['**/README.md', '**/TODO.md', '**/REF.md', 'parts/**', 'public/**'],
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  sitemap: {
    hostname: 'https://docs.accessiblesurveys.com',
  },
  head: [
    ['link', { rel: 'icon', href: '/a14y_logo_style.svg' }],
    ['link', { rel: 'describedby', type: 'text/plain', href: '/llms.txt' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://a11ydata.com/#organization',
        name: 'Accessible Data Limited',
        legalName: 'Accessible Data Limited',
        url: 'https://a11ydata.com/',
        logo: 'https://a11ydata.com/images/logo/logo_192.png',
        brand: { '@type': 'Brand', name: 'Accessible Surveys', url: 'https://accessiblesurveys.com/' },
        sameAs: [
          'https://www.linkedin.com/company/19765136',
          'https://bsky.app/profile/accessibledata.bsky.social',
          'https://find-and-update.company-information.service.gov.uk/company/10512937',
        ],
      }),
    ],
  ],
  transformHead({ pageData }) {
    const article = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: pageData.title,
      description: pageData.frontmatter.description,
      url: `https://docs.accessiblesurveys.com/${pageData.relativePath.replace(/(index)?\.md$/, '')}`,
      ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
      publisher: { '@id': 'https://a11ydata.com/#organization' },
      isPartOf: {
        '@type': 'WebSite',
        name: 'Accessible Data Documentation',
        url: 'https://docs.accessiblesurveys.com/',
      },
    }
    return [['script', { type: 'application/ld+json' }, JSON.stringify(article)]] as const
  },
  srcDir: "docs",

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/a14y_logo_style.svg',
    editLink: {
      pattern: 'https://github.com/preignition/program-user-guide/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    search: {
      provider: 'algolia',
      options: {
        appId: 'YHQBY741RD',
        indexName: 'a11y-data-doc-crawler',
        apiKey: '5cc71dd055506e2b975024ace4074cb7',
        askAi: {
          assistantId: 'hMFvvrrSqi93',
          sidePanel: true
        }
      }
    },

    nav: getNav(),
    sidebar: getSidebar(),
    socialLinks: getSocialLinks()
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.includes('-')
      }
    }
  },
  markdown: {
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
        tokens[idx].attrSet('v-pre', '')
        return defaultCodeInline(tokens, idx, options, env, self)
      }
    }
  }
  // additionalConfig(path) {
  //   return [{
  //     title: `Hello from ${path}`,
  //     'app/survey/': surveyConfig
  //   }]
  // }
})

function getNav() {
  const nav = getRootNav()
  nav.push({
    text: 'Apps',
    items: [
      { text: 'All Applications', link: '/app/index' },
      { text: 'Survey App', link: '/app/survey/index' },
      { text: 'Listserv App', link: '/app/listserv/index' },
      { text: 'Customer Portal', link: '/app/customer/index' },
      { text: 'User App', link: '/app/user/index' },
      { text: 'Blog App', link: '/app/blog/index' },
      { text: 'Discussion App', link: '/app/discussion/index' },
    ],
  })
  nav.push({ text: 'Components', link: '/components/index' })
  nav.push({ text: 'Accessibility', link: '/compliance/index' })
  nav.push({ text: 'Release Notes', link: '/release-notes/index' })
  nav.push({ text: 'API', link: '/api.html', target: '_blank' })
  nav.push({ text: 'Accessible Surveys', link: 'https://accessiblesurveys.com' })
  return nav
}