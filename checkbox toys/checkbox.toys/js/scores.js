;(() => {
  const STORAGE_KEY = "you're only cheating yourself!"
  const SEASON = "s1"

  let scoreTemplate = {
    scale: null,
    catch: null,
    zigzag: null,
    wave: null,
    sprint: null,
  }

  // Saves to local storage, and also returns saved data
  function save(name, time) {
    let data = load()
    data[name] = time
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return data
  }

  function load() {
    let data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      return JSON.parse(data)
    } else {
      return scoreTemplate
    }
  }

  window.dontcheat = {}
  window.dontcheat.save = save
  window.dontcheat.load = load

  function msToTime(duration, long = false) {
    var milliseconds = parseInt((duration % 1000) / 10)
        .toString()
        .padStart(2, "0"),
      seconds = Math.floor((duration / 1000) % 60),
      minutes = Math.floor((duration / (1000 * 60)) % 60),
      minutes = minutes < 10 ? "0" + minutes : minutes
    seconds = seconds < 10 ? "0" + seconds : seconds

    let timeString = minutes + ':' + seconds

    if(long) {
      timeString = seconds + "s " + milliseconds + 'ms'
      if(minutes !== '00') {
        timeString = minutes + 'm ' + timeString
      } 
    }
    
    return timeString
  }

  function applyFixedScores() {
    let scores = load()
    let foundScore = false

    let totalScore = 0

    Object.keys(scores).map((key) => {
      let score = scores[key]
      const ID = `#${SEASON}-${key}`

      if (score) {
        if (totalScore !== null) {
          totalScore += score
        }

        foundScore = true
        const scoreCheckbox = document.querySelector(ID + " input")
        scoreCheckbox.checked = true

        const scoreElement = document.querySelector(ID + " .score")
        if (scoreElement) {
          scoreElement.innerHTML = msToTime(score)
          scoreElement.classList.add("showScore")
        }
      } else {
        const scoreCheckbox = document.querySelector(ID + " input")

        scoreCheckbox.checked = false
        totalScore = null

        const scoreElement = document.querySelector(ID + " .score")
        if (scoreElement) {
          scoreElement.classList.remove("showScore")
          scoreElement.innerHTML = "No Time Yet"
        }
      }
    })

    if (totalScore) {
      const el = document.querySelector(".last .score")
      if(el) {
        el.innerHTML = msToTime(totalScore, true)
      }
    }

    if (foundScore) {
      let resetScore = document.querySelector(".delete.hidden")
      if (resetScore) {
        resetScore.classList.remove("hidden")
        resetScore.addEventListener("click", () => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(scoreTemplate))
          applyFixedScores()
          window.scrollTo({ top: 0, behavior: "smooth" })
          document.querySelector(".last .score").innerHTML =
            "Finish All Games First"
        })
      }
    }
  }

  applyFixedScores()
})()
