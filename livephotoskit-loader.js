module.exports = function livephotoskitIframeLoader(source) {
  return source.replace(
    /window\.top/g,
    "(function(){try{return window.top.document&&window.top}catch(e){return window}})()"
  )
}
