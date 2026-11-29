fetch("https://raw.githubusercontent.com/boyninja1555/boredon/main/spec.txt")
    .then(r => r.text())
    .then(r => document.querySelector("pre").textContent = r)
