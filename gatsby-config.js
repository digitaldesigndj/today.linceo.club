require("dotenv").config({
  path: `.env`,
})

module.exports = {
  pathPrefix: "/gatsby-react-bootstrap-starter",
  siteMetadata: {
    title: `Linceo Today`,
    description: `A website for my son`,
    author: `Taylor Young`,
  },
  plugins: [
    `gatsby-plugin-root-import`,
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `gallery`,
        path: `${__dirname}/src/images/LinceoSelect`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `livephotos`,
        path: `${__dirname}/static/livephotos`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-plugin-sass`,
      options: {
        implementation: require("sass"),
        includePaths: [`${__dirname}/node_modules/bootstrap/scss`],
        // postCssPlugins: [somePostCssPlugin()],
        precision: 6,
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `linceo-today-react-bootstrap`,
        short_name: `linceo-today`,
        start_url: `/`,
        background_color: `#20232a`,
        theme_color: `#20232a`,
        display: `minimal-ui`,
        icon: `src/images/gatsby-icon.png`,
      },
    },
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    `gatsby-plugin-offline`,
  ],
}
