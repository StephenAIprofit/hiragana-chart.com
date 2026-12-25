"""Square product thumbnail (1280x1280 PNG via render_thumbnail.js)."""
import os
from build import diagram, HERE

html = """<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css">
<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/400.css">
<style>
*{margin:0;box-sizing:border-box}
body{width:640px;height:640px;background:#f3eee5;font-family:"Noto Sans JP",sans-serif;position:relative;overflow:hidden;text-align:center;display:flow-root}
.bar{position:absolute;left:0;right:0;height:26px;background:#1d4d3f}.t{top:0}.b{bottom:0}
.art{width:300px;height:300px;margin:58px auto 0;background:#faf6ef;border-radius:14px;position:relative;box-shadow:0 2px 10px rgba(31,52,89,.08)}
.art svg{width:100%;height:100%}
.art svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.badge{position:absolute;right:-22px;bottom:-22px;width:84px;height:84px;border-radius:50%;background:#b23a2e;color:#fff;font-weight:700;font-size:32px;line-height:84px}
h1{margin-top:34px;color:#1d4d3f;font-size:56px;font-weight:700;line-height:1}
h1 em{font-style:normal;color:#a33a2e}
h2{margin-top:8px;color:#1d4d3f;font-size:34px;font-weight:700}
p{margin-top:16px;color:#a33a2e;font-size:21px;font-weight:700;letter-spacing:.02em}
</style>
<div class="bar t"></div>
<div class="art">{ART}<div class="badge">N4</div></div>
<h1>N4 <em>KANJI</em></h1>
<h2>Practice Workbook</h2>
<p>165 kanji · stroke order · printable PDF</p>
<div class="bar b"></div>
<script>
var svg=document.querySelector("svg.diagram"),paths=svg.querySelectorAll("path"),placed=[];
svg.querySelectorAll("circle").forEach(function(c,i){var x=+c.getAttribute("cx"),y=+c.getAttribute("cy");
 if(placed.some(function(q){return Math.hypot(q[0]-x,q[1]-y)<6})){var pt=paths[i].getPointAtLength(Math.min(10,paths[i].getTotalLength()*.4));
 x=pt.x;y=pt.y;c.setAttribute("cx",x.toFixed(1));c.setAttribute("cy",y.toFixed(1));}placed.push([x,y]);});
</script>""".replace("{ART}", diagram("楽", width=5.4))
open(os.path.join(HERE, "thumbnail.html"), "w", encoding="utf-8").write(html)
print("wrote thumbnail.html")
