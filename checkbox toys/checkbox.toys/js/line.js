;(() => {
  let startTime, animationFrame, countdownTimeout

  const compliments = [
    "Speedy!",
    "Whoaaaah!",
    "Gotta go fast!",
    "Chickity Check!",
  ]

  const type = document.querySelector(".game").dataset.type
  const falseStartTime = 2000 // 2s
  const extraStartTime = 1000
  let addExtraTime = 0
  let time = 0
  let startIndex = 0
  let currentCountdown = 3
  let started = false
  let falseStarted = false
  const tipEl = document.querySelector(".tip")
  const completeWarning =
    "COMPLETE! <br><br> Retries will cost you +1 seconds. <br><br> You can reset scores on home page."
  const startButton = document.querySelector(".startButton")
  const checkboxEls = document.querySelectorAll('.game input[type="checkbox"]')
  const checkboxes = [...checkboxEls]

  function init() {
    startButton.addEventListener("click", countdown)

    let loadedData = window.dontcheat.load()
    const isComplete = loadedData[type] !== null

    if (isComplete) {
      tipEl.innerHTML = completeWarning
      addExtraTime += extraStartTime
    }

    checkboxes.forEach((checkbox, index) => {
      onCheckboxClick(checkbox, index)
    })

    if (type === "catch") {
      checkboxes.forEach((checkbox, index) => {
        checkbox.style = `transform: translateY(${Math.floor(
          (Math.random() <= 0.5 ? 1 : -1) * (Math.random() * index * 3) + 1
        )}px);`
      })
    }
  }

  function onCheckboxClick(checkbox, index) {
    checkbox.addEventListener("click", () => {
      checkbox.removeEventListener("click", onCheckboxClick)
      let nextBox = checkboxes[index + 1]
      nextBox?.removeAttribute("disabled")

      if (started === false) {
        falseStarted = true
        startTimer()
        tipEl.classList.add("red")
        tipEl.classList.add("fadeOut")
        tipEl.innerHTML = "Oh no! +2"
      } else if (started === true && !falseStarted) {
        tipEl.classList.add("fadeOut")
        tipEl.innerHTML = "Nice! Lets go!"
      }

      if (checkAllChecked()) {
        end()
      }
    })
  }

  function end() {
    cancelAnimationFrame(animationFrame)
    saveScoresApplyScores()
  }

  function saveScoresApplyScores() {
    let allScores = window?.dontcheat.save(type, time)
    document.querySelector(
      "#s1-" + type + ' input[type="checkbox"]'
    ).checked = true

    // Show next one in popup
    tipEl.classList.remove("red")
    tipEl.classList.remove("fadeOut")

    var compliment = compliments[Math.floor(Math.random() * compliments.length)]
    var next = Object.keys(allScores).find((key) => allScores[key] === null)

    if (next) {
      tipEl.innerHTML =
        compliment +
        `</br></br> Next up: </br><a href='/${next}'>${capitalizeFirstLetter(
          next
        )}</a>`
    } else {
      tipEl.innerHTML =
        "Thats all of them, </br></br> Head: <a href='/#total'>Home</a> to see your final score!"
    }
  }

  function countdown() {
    startButton.removeEventListener("click", countdown)
    startButton.innerHTML = currentCountdown

    if (currentCountdown === 3) {
      checkboxes[0].removeAttribute("disabled")
    }

    currentCountdown--

    if (currentCountdown !== 0) {
      countdownTimeout = setTimeout(countdown, Math.random() * 400 + 900)
    } else if (currentCountdown === 0) {
      countdownTimeout = setTimeout(startTimer, Math.random() * 500 + 800)
    }
  }

  const checkAllChecked = () => {
    return checkboxes.every((item) => {
      return item.checked
    })
  }

  function startTimer() {
    clearTimeout(countdownTimeout)
    started = true
    if (falseStarted) {
      startTime = Date.now() - falseStartTime - addExtraTime
    } else {
      startTime = Date.now() - addExtraTime
    }
    animationFrame = window.requestAnimationFrame(tick)
  }

  function tick() {
    time = Date.now() - startTime
    startButton.innerHTML = msToTime(time)
    animationFrame = window.requestAnimationFrame(tick)
  }

  function msToTime(duration) {
    var milliseconds = parseInt((duration % 1000) / 10)
        .toString()
        .padStart(2, "0"),
      seconds = Math.floor((duration / 1000) % 60),
      minutes = Math.floor((duration / (1000 * 60)) % 60),
      minutes = minutes < 10 ? "0" + minutes : minutes
    seconds = seconds < 10 ? "0" + seconds : seconds

    return seconds + ":" + milliseconds
  }

  function capitalizeFirstLetter(string) {
    // Lol
    if (string === "zigzag") return "ZigZag"
    return string.charAt(0).toUpperCase() + string.slice(1)
  }

  init()
})()
