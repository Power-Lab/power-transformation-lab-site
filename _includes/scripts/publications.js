// true if a visible article follows this year heading before the next year or section heading
function hasVisibleArticleInYear(h3) {
    let el = h3.nextElementSibling
    while (el && !el.matches("h2, h3")) {
        if (el.classList.contains("article-container") && el.style.display !== "none") return true
        el = el.nextElementSibling
    }
    return false
}

function hasArticleContainerAfterH2(h2Element) {
    // Get the parent of the h2Element
    let parent = h2Element.parentElement;

    // Get all children of the parent
    let children = Array.from(parent.children);

    // Get the index of the h2Element in the children array
    let h2Index = children.indexOf(h2Element);

    // Iterate from the h2Element to the next h2 or the end of the parent
    for (let i = h2Index + 1; i < children.length; i++) {
        let child = children[i];

        // If we find another h2, we stop looking
        if (child.tagName.toLowerCase() === 'h2') {
            return false;
        }

        // If the child is a div, has the class 'article-container' and the display style is 'block', return true
        if (
            child.tagName.toLowerCase() === 'div' &&
            child.classList.contains('article-container') &&
            child.style.display === 'block'
        ) {
            return true;
        }
    }

    // If we reached this point, no div with the class 'article-container' and display style 'block' was found
    return false;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a.box").forEach(box => {
    const filterTitle = box.getAttribute("href")
    box.addEventListener("click", e => {
      e.preventDefault()
      // mark the chosen theme so the filter state is visible
      document.querySelector(".layout__publications").classList.add("is-filtered")
      document.querySelectorAll("a.box").forEach(b => b.classList.toggle("is-active", b === box))
      document.querySelectorAll("div.article-container").forEach(div => {
        if (div.getAttribute("data-encode-topic") == filterTitle) {
          div.style.display = "block";
        } else {
          div.style.display = "none"
        }
      })
      document.querySelectorAll("h2.section-header").forEach(h2 => {
        const hasContent = hasArticleContainerAfterH2(h2)
        if (hasContent) {
          h2.style.display = "block"
        } else {
          h2.style.display = "none"
        }
      })
      // hide year headings with no visible entries under them
      document.querySelectorAll("h3.year-header").forEach(h3 => {
        h3.style.display = hasVisibleArticleInYear(h3) ? "block" : "none"
      })
    })
  })
  document.querySelector("#show-all").addEventListener("click", e => {
    e.preventDefault()
    document.querySelector(".layout__publications").classList.remove("is-filtered")
    document.querySelectorAll("a.box").forEach(b => b.classList.remove("is-active"))
    document.querySelectorAll("div.article-container").forEach(div => {
      div.style.display = "block"
    })
    document.querySelectorAll("h2.section-header, h3.year-header").forEach(h => {
      h.style.display = "block"
    })
  })

  const topic = window.location.hash.slice(1)
  if (topic) {
    const button = Array.from(document.querySelectorAll("a.box"))
      .find(b => b.getAttribute("href") === topic)
    if (button) {
      button.click()
      // coming from a theme link (e.g. the Research page): jump to the filter
      // boxes so the filtered list is in view, like the Projects and Models links
      // (after the page has fully loaded, or the browser's own load-time scroll undoes it)
      window.addEventListener("load", () => setTimeout(() => {
        button.closest(".triple-box-container").scrollIntoView({ block: "start" })
      }, 0))
    }
  }
})


