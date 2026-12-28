var H5PUpgrades=H5PUpgrades||{};H5PUpgrades["H5P.Video"]=function(){var e=function(e,t,o,r){e.hasOwnProperty(t)&&(o instanceof String||"string"==typeof o?r||(r=e):(r=o,o=t),r[o]=e[t],delete e[t])};return{1:{
/**
       * Asynchronous content upgrade hook.
       * Upgrades content parameters to support Video 1.1.
       *
       * Renames some parameters to better suiting names, groups language
       * localizations and moves copyrights to new object.
       *
       * @public
       * @params {Object} parameters
       * @params {Function} finished
       */
1:function(t,o){
// Move old copyright properties
var r;if(e(t,"files","sources"),e(t,"fitToWrapper","fit"),t.contentName&&(t.l10n={},e(t,"contentName","name",t.l10n)),t.copyright&&t.sources&&t.sources[0]&&(r=t.sources[0]),r&&r.copyright)for(var a=["title","author","source","license"],l=0;l<a.length;l++){var i=a[l];t.copyright[i]&&!r.copyright[i]&&e(t.copyright,i,r.copyright)}t.copyright&&delete t.copyright,o(null,t)},2:function(e,t){e.visuals={},e.visuals.poster=e.poster,e.visuals.fit=e.fit,e.visuals.controls=e.controls,delete e.poster,delete e.fit,delete e.controls,e.playback={},e.playback.autoplay=e.autoplay,e.playback.loop=e.loop,delete e.autoplay,delete e.loop,e.a11y=[],t(null,e)},5:function(e,t,o){if(e.sources&&e.sources.length>0){var r=e.sources[0].copyright;if(r){var a=[];r.year&&(a=r.year.replace(" ","").replace("--","-").split("-"));var l=a.length>0?new Date(a[0]).getFullYear():void 0,i=a.length>0?new Date(a[1]).getFullYear():void 0,s={title:r.title,authors:r.author?[{name:r.author,role:"Author"}]:void 0,source:r.source,yearFrom:isNaN(l)?void 0:l,yearTo:isNaN(i)?void 0:i,license:r.license,licenseVersion:r.version};(o=o||{}).metadata=s,e.sources.forEach(function(e){delete e.copyright})}}t(null,e,o)}}}}();