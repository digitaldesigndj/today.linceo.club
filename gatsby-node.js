const path = require(`path`)

exports.onCreatePage = async ({ page, actions }) => {
  const { createPage } = actions
  // page.matchPath is a special key that's used for matching pages
  // only on the client.
  if (page.path.match(/^\/members/)) {
    page.matchPath = "/members/*"
    // Update the page.
    createPage(page)
  }
}

exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === "build-html") {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /livephotoskit/,
            use: loaders.null(),
          },
        ],
      },
    })
  } else {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /livephotoskit\.js$/,
            use: [path.resolve(__dirname, "livephotoskit-loader.js")],
          },
        ],
      },
    })
  }
}

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions
  createTypes(`
    type StrapiGlobal implements Node {
      LinceoBirthday: Date
    }
    type StrapiPage implements Node {
      Slug: String
      Template: String
      Title: String
      Markdown: String
    }
  `)
}

exports.sourceNodes = ({ actions, createNodeId, createContentDigest }) => {
  const { createNode } = actions

  const globalData = {
    LinceoBirthday: "2020-09-01T00:00:00.000Z",
  }
  createNode({
    ...globalData,
    id: createNodeId("strapi-global-1"),
    internal: {
      type: "StrapiGlobal",
      contentDigest: createContentDigest(globalData),
    },
  })

  const mockPages = [
    {
      Slug: "about",
      Template: "page",
      Title: "About Linceo",
      Markdown:
        "Welcome to **Linceo Today**, a photo and live-photo archive celebrating Linceo's adventures and milestones.",
    },
    {
      Slug: "milestones",
      Template: "page",
      Title: "Milestones",
      Markdown:
        "Explore the **Gallery** for curated portraits and the **Live Gallery** for interactive motion snapshots.",
    },
  ]

  mockPages.forEach((page, idx) => {
    createNode({
      ...page,
      id: createNodeId(`strapi-page-${idx}`),
      internal: {
        type: "StrapiPage",
        contentDigest: createContentDigest(page),
      },
    })
  })
}

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions
  const result = await graphql(`
    {
      strapiPages: allStrapiPage {
        edges {
          node {
            Title
            Slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild(`Error while running GraphQL query.`)
    return
  }

  result.data.strapiPages.edges.forEach(({ node }) => {
    const pagePath = node.Slug.startsWith("/") ? node.Slug : `/${node.Slug}`
    createPage({
      path: pagePath,
      component: path.resolve(`src/templates/page.js`),
      context: { Slug: node.Slug },
    })
  })
}

// pm2 start npm --name "admin.linceo.today-develop" -- run develop
