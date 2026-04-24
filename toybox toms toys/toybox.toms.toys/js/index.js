var elem = document.querySelector(".grid")
var ul = document.querySelector(".grid")
for (var i = ul.children.length; i >= 0; i--) {
  try {
    ul.appendChild(ul.children[(Math.random() * i) | 1])
  } catch {}
}

if (window.innerWidth >= 800) {
  var pckry = new Packery(elem, {
    itemSelector: ".grid-item",
  })

  var pckry = new Packery(".grid", {})
}
