/* ===== HOMEPAGE INTERACTIONS START ===== */
document.addEventListener("DOMContentLoaded", async function () {
  await window.CX_CONTENT_READY;
  var $ = function (id) {
    return document.getElementById(id);
  };
  if (!$("featGrid") || !CONTENT.length) return;

  var homeSearch = document.querySelector(".home-search");
  if (homeSearch) {
    var homeSearchInput = homeSearch.querySelector('input[name="q"]');
    var searchTimer;

    homeSearch.addEventListener("click", function (event) {
      if (event.target !== homeSearchInput) homeSearchInput.focus();
    });

    homeSearchInput.addEventListener("input", function () {
      window.clearTimeout(searchTimer);
      var query = homeSearchInput.value.trim();
      if (!query) return;

      searchTimer = window.setTimeout(function () {
        window.location.href =
          homeSearch.action + "?q=" + encodeURIComponent(query);
      }, 250);
    });

    homeSearch.addEventListener("submit", function (event) {
      window.clearTimeout(searchTimer);
      if (!homeSearchInput.value.trim()) {
        event.preventDefault();
        homeSearchInput.focus();
      }
    });

    homeSearchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        window.clearTimeout(searchTimer);
        homeSearchInput.value = "";
      }
    });
  }

  var count = function (type) {
    return CONTENT.filter(function (c) {
      return c.type === type;
    }).length;
  };
  var episodes = CONTENT.reduce(function (total, c) {
    return total + CX.episodes(c).length;
  }, 0);
  $("stats").innerHTML = [
    ["Total Movies", count("movie")],
    ["Total Series", count("series")],
    ["Total Anime", count("anime")],
    ["Total Videos", CONTENT.length + episodes],
  ]
    .map(function (item) {
      return (
        '<div class="stat"><b>' +
        item[1] +
        "</b><span>" +
        item[0] +
        "</span></div>"
      );
    })
    .join("");

  var categories = [
    { name: "All", icon: "" },
    {
      name: "Movies",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4v5H4zm6 0h4v5h-4zm6 0h4v5h-4zM3 10h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm3 2v7h2v-7zm5 0v7h2v-7zm5 0v7h2v-7z"/></svg>',
    },
    {
      name: "Anime",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c4-2 8-2 12 0l4 4-2 2-3-2-2 3 3 2-2 4H8l-1-4 3-2-2-3-3 2-3-2zm3 1 2 2 1-3zm9 0-3-1 1 3zM8 16h8l1-2H7z"/></svg>',
    },
    {
      name: "Cartoons",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m-3 7a1.4 1.4 0 1 1 0 2.8A1.4 1.4 0 0 1 9 10m6 0a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8m-7 5h8a4.5 4.5 0 0 1-8 0"/></svg>',
    },
    {
      name: "Series",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v14H3zm2 2v10h14V6zm4 14h6v2H9z"/></svg>',
    },
    {
      name: "Documentaries",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m7.9 9h-3a15 15 0 0 0-1.2-6 8.03 8.03 0 0 1 4.2 6M12 4c1 1.4 1.8 4 2 7h-4c.2-3 1-5.6 2-7m-3.7 1a15 15 0 0 0-1.2 6h-3a8.03 8.03 0 0 1 4.2-6M4.1 13h3a15 15 0 0 0 1.2 6 8.03 8.03 0 0 1-4.2-6m7.9 7c-1-1.4-1.8-4-2-7h4c-.2 3-1 5.6-2 7m3.7-1a15 15 0 0 0 1.2-6h3a8.03 8.03 0 0 1-4.2 6"/></svg>',
    },
  ];
  $("cats").innerHTML = categories
    .map(function (category) {
      return (
        '<a class="cat" data-category="' +
        category.name +
        '" href="pages/search.html' +
        (category.name === "All"
          ? ""
          : "?cat=" + encodeURIComponent(category.name)) +
        '"><span class="cat-mark">' +
        category.icon +
        '</span><span class="cat-name">' +
        category.name +
        "</span></a>"
      );
    })
    .join("");

  var find = function (text) {
    var title = text.toLowerCase();
    return (
      CONTENT.filter(function (c) {
        return c.title.toLowerCase() === title;
      })[0] ||
      CONTENT.filter(function (c) {
        return c.title.toLowerCase().indexOf(title) > -1;
      })[0]
    );
  };
  var oggy3 = find("Oggy and the Cockroaches - Episode 3");
  var newOggy = find("New Born of Oggy and the Cockroaches");
  var doraemon = find(
    "Doraemon Movie - Nobita's Great Adventure in Antarctica",
  );
  var oggy1 = find("Oggy and the Cockroaches - Episode 1");
  var kingdom = find("Paper Kingdoms");
  var undersea = find("Doraemon Movie - Castle of the Undersea Devil");
  var crimson = find("Crimson Alley");
  var lighthouse = find("The Last Lighthouse");
  var neon = find("Neon Harbor");
  var oggy2 = find("Oggy and the Cockroaches - Episode 2");
  var curated = function (items, fallback, limit) {
    var unique = [];
    items.forEach(function (item) {
      if (item && unique.indexOf(item) < 0) unique.push(item);
    });
    fallback.forEach(function (item) {
      if (unique.length < limit && unique.indexOf(item) < 0) unique.push(item);
    });
    return unique.slice(0, limit);
  };

  /* ===== SHARED VIDEO THUMBNAILS START ===== */
  var thumbnail = function (c) {
    return CX.thumb(c);
  };
  /* ===== SHARED VIDEO THUMBNAILS END ===== */
  var card = function (c) {
    var watch = CX.watchUrl(c),
      safeTitle = CX.esc(c.title),
      safeDescription = CX.esc(c.desc);
    return (
      '<article class="card"><a class="thumb" style="--h:' +
      c.h +
      '" href="' +
      watch +
      '" aria-label="' +
      safeTitle +
      '">' +
      thumbnail(c) +
      '<span class="dur">' +
      CX.esc(c.dur) +
      "</span></a>" +
      '<div class="cbody"><h3><a href="' +
      watch +
      '">' +
      safeTitle +
      '</a></h3><small class="mobile-card-meta' +
      (c.dur ? "" : " category-meta") +
      '">' +
      CX.esc(c.dur || "") +
      "</small><p>" +
      safeDescription +
      "</p>" +
      '<div class="row"><a class="btn" href="' +
      watch +
      '">▶ &nbsp;Watch Now</a><a class="btn ghost details" href="' +
      CX.detailsUrl(c) +
      '">Details</a>' +
      '<button class="btn ghost save" type="button" data-id="' +
      CX.esc(c.id) +
      '" data-title="' +
      safeTitle +
      '" aria-label="Save ' +
      safeTitle +
      '" aria-pressed="false" title="Save ' +
      safeTitle +
      '">' +
      CX.saveIcon +
      '<span class="save-label">Save</span></button>' +
      '<button class="btn ghost share" type="button" data-id="' +
      CX.esc(c.id) +
      '" aria-label="Share ' +
      safeTitle +
      '" title="Share"><svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.1"></path></svg></button></div><p class="msg share-msg" role="status" hidden></p></div></article>'
    );
  };
  var item = function (c, withPlay) {
    var play = withPlay
      ? '<a class="btn" href="' + CX.watchUrl(c) + '">Play</a>'
      : "";
    return (
      '<div class="item"><a class="thumb" style="--h:' +
      c.h +
      '" href="' +
      CX.watchUrl(c) +
      '">' +
      thumbnail(c) +
      "</a>" +
      '<div><h4><a href="' +
      CX.watchUrl(c) +
      '">' +
      CX.esc(c.title) +
      "</a></h4><small>" +
      CX.esc(c.cat + (c.dur ? " • " + c.dur : "")) +
      "</small></div>" +
      play +
      "</div>"
    );
  };

  var recentAddedItems = CONTENT.slice()
    .sort(function (a, b) {
      return (
        b.added.localeCompare(a.added) ||
        Number(!!b.adminManaged) - Number(!!a.adminManaged) ||
        b.i - a.i
      );
    })
    .slice(0, 5);
  var spotlightList = recentAddedItems;
  var spotlightIndex = 0;
  var spotlightTimer = null;
  var hero = $("heroFeat");
  function showHero(c) {
    if (!c) return;
    hero.href = CX.watchUrl(c);
    hero.setAttribute("aria-label", "Watch " + c.title);
    hero.innerHTML =
      thumbnail(c) +
      '<span class="cap"><span class="spotlight-meta"><strong>' +
      CX.esc(c.cat) +
      "</strong><span>" +
      CX.esc(c.genre) +
      (c.dur ? " · " + CX.esc(c.dur) : "") +
      "</span><em>♥ 98% Match</em></span>" +
      "<b>" +
      CX.esc(c.title) +
      '</b><span class="spotlight-description">' +
      CX.esc(
        c.desc || "Discover your next favorite from the CINEMIX library.",
      ) +
      "</span></span>";
    var badge = document.createElement("div");
    badge.className = "home-spotlight-badges";
    badge.innerHTML = "<span>4K UHD</span><span>ATMOS</span>";
    hero.parentNode
      .querySelectorAll(
        ".home-spotlight-badges,.home-spotlight-actions,.home-spotlight-dots",
      )
      .forEach(function (node) {
        node.remove();
      });
    hero.parentNode.appendChild(badge);
    var actions = document.createElement("div");
    actions.className = "home-spotlight-actions";
    actions.innerHTML =
      '<a href="' +
      CX.watchUrl(c) +
      '">▶ &nbsp;Watch Now</a><a href="' +
      CX.detailsUrl(c) +
      '">ⓘ &nbsp;Explore</a>';
    hero.parentNode.appendChild(actions);
    var dots = document.createElement("div");
    dots.className = "home-spotlight-dots";
    dots.innerHTML = spotlightList
      .map(function (_, i) {
        return (
          '<button type="button" aria-label="Show featured title ' +
          (i + 1) +
          '" class="' +
          (i === spotlightIndex ? "active" : "") +
          '" aria-current="' +
          String(i === spotlightIndex) +
          '" data-index="' +
          i +
          '"></button>'
        );
      })
      .join("");
    hero.parentNode.appendChild(dots);
  }
  function startSpotlightTimer() {
    window.clearInterval(spotlightTimer);
    if (
      spotlightList.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    spotlightTimer = window.setInterval(function () {
      if (document.hidden) return;
      spotlightIndex = (spotlightIndex + 1) % spotlightList.length;
      showHero(spotlightList[spotlightIndex]);
    }, 5000);
  }
  function changeSpotlight(index) {
    spotlightIndex = (index + spotlightList.length) % spotlightList.length;
    showHero(spotlightList[spotlightIndex]);
    startSpotlightTimer();
  }
  showHero(spotlightList[spotlightIndex]);
  startSpotlightTimer();
  $("heroFeat").parentNode.addEventListener("click", function (event) {
    var dot = event.target.closest(".home-spotlight-dots button");
    if (!dot) return;
    changeSpotlight(Number(dot.dataset.index));
  });
  var featured = CONTENT.slice()
    .sort(function (a, b) {
      return (
        b.added.localeCompare(a.added) ||
        Number(!!b.adminManaged) - Number(!!a.adminManaged) ||
        b.i - a.i
      );
    })
    .slice(0, 15);
  for (var featuredIndex = featured.length - 1; featuredIndex > 0; featuredIndex--) {
    var randomIndex = Math.floor(Math.random() * (featuredIndex + 1));
    var featuredVideo = featured[featuredIndex];
    featured[featuredIndex] = featured[randomIndex];
    featured[randomIndex] = featuredVideo;
  }
  CX.mount($("featGrid"), featured.map(card).join(""));

  var popular = curated(
    [
      oggy3,
      doraemon,
      kingdom,
      crimson,
      lighthouse,
      neon,
      oggy2,
      newOggy,
      undersea,
    ],
    CONTENT,
    10,
  );
  $("trendingRow").innerHTML = popular
    .map(function (c, index) {
      return (
        '<a class="trend-card" href="' +
        CX.watchUrl(c) +
        '"><span class="trend-rank">' +
        (index + 1) +
        '</span><span class="trend-poster thumb">' +
        thumbnail(c) +
        '<span class="trend-copy"><small>' +
        CX.esc(c.cat) +
        "</small><b>" +
        CX.esc(c.title) +
        "</b></span></span></a>"
      );
    })
    .join("");

  var hubPicks = curated([oggy3, crimson, lighthouse, neon], CONTENT, 50);
  $("exploreList").innerHTML = hubPicks
    .map(function (c) {
      return item(c, true);
    })
    .join("");

  var posters = curated([lighthouse, neon, oggy2, crimson, oggy1], CONTENT, 50);
  $("posterGrid").innerHTML = posters
    .map(function (c) {
      /* ===== POSTER IMAGE SOURCE START ===== */
      var image = CX.thumbUrl(c),
        youtubeFallback =
          c.source === "youtube" && c.yt
            ? "https://i.ytimg.com/vi/" +
              encodeURIComponent(c.yt) +
              "/hqdefault.jpg"
            : "";
      var posterImage = image
        ? '<img loading="lazy" src="' +
          CX.esc(image) +
          '" data-fallback="' +
          CX.esc(youtubeFallback) +
          '" onerror="if(this.dataset.fallback&&!this.dataset.fallbackUsed){this.dataset.fallbackUsed=\'1\';this.src=this.dataset.fallback}else{this.onerror=null;this.remove()}" alt="' +
          CX.esc(c.title) +
          '">'
        : "";
      /* ===== POSTER IMAGE SOURCE END ===== */
      return (
        '<a class="poster-card" href="' +
        CX.watchUrl(c) +
        '">' +
        posterImage +
        '<span class="poster-tag">' +
        CX.esc(c.cat) +
        '</span><span class="poster-play"><span>▶</span></span>' +
        '<span class="poster-copy"><b>' +
        CX.esc(c.title) +
        "</b><small>" +
        CX.esc(c.cat) +
        "</small></span></a>"
      );
    })
    .join("");

  function recent() {
    var list = CXH.list()
      .map(function (entry) {
        var c = CX.get(entry.id);
        return c ? { content: c, episode: entry.ep } : null;
      })
      .filter(Boolean)
      .slice(0, 2);
    $("recentWatched").innerHTML = list.length
      ? list
          .map(function (entry) {
            var c = entry.content,
              url = CX.watchUrl(c, entry.episode);
            return (
              '<div class="item"><a class="thumb" href="' +
              url +
              '">' +
              thumbnail(c) +
              '</a><div><h4><a href="' +
              url +
              '">' +
              CX.esc(c.title) +
              "</a></h4><small>" +
              CX.esc(c.cat + (c.dur ? " • " + c.dur : "")) +
              "</small></div></div>"
            );
          })
          .join("")
      : '<p class="empty">Videos you watch will show up here.</p>';
  }
  recent();

  $("recentAdded").innerHTML = recentAddedItems.length
    ? recentAddedItems.map(function (content) {
        return item(content, false);
      }).join("")
    : '<p class="empty">No recently added videos.</p>';

  var badgeClasses = {
    "": "",
    "teal-badge": "teal-badge",
    "green-badge": "green-badge",
  };
  var upcoming = (window.UPCOMING_RELEASES || []).filter(function (release) {
    return (
      release &&
      release.title &&
      (/^https?:\/\/\S+$/i.test(release.image) ||
        /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(release.image) ||
        !release.image)
    );
  });
  $("upcomingGrid").innerHTML = upcoming.length
    ? upcoming
        .map(function (release) {
          var badgeClass = badgeClasses[release.badgeClass] || "";
          return (
            '<article class="upcoming-card"><div class="upcoming-art">' +
            (release.image
              ? '<img src="' + CX.esc(release.image) + '" alt="' +
                CX.esc(release.imageAlt || release.title) +
                '" loading="lazy" onerror="this.remove()">'
              : "") +
            "<span>" +
            CX.esc(release.release || "COMING SOON") +
            '</span><b class="' +
            badgeClass +
            '">' +
            CX.esc(release.badge || "Coming Soon") +
            '</b></div><div class="upcoming-copy"><small>' +
            CX.esc(release.meta || "") +
            "</small><h3>" +
            CX.esc(release.title) +
            "</h3><p>" +
            CX.esc(release.description || "") +
            '</p><button type="button" class="remind-button"><span>♧</span> Remind Me</button></div></article>'
          );
        })
        .join("")
    : '<p class="empty">No upcoming releases have been added yet.</p>';

  var reviews = window.CX_REVIEWS || [];
  $("reviewGrid").innerHTML = reviews.length
    ? reviews
        .map(function (review) {
          var stars = Math.max(1, Math.min(5, Number(review.stars) || 0));
          return (
            '<article class="review-card"><div class="review-head"><div><b>' +
            CX.esc(review.name || "CINEMIX member") +
            '</b><small>Approved review</small></div><span class="stars" aria-label="' +
            stars +
            ' out of 5 stars">' +
            "★★★★★".slice(0, stars) +
            "☆☆☆☆☆".slice(0, 5 - stars) +
            "</span></div><p>" +
            CX.esc(review.text || "") +
            "</p></article>"
          );
        })
        .join("")
    : '<p class="empty">No approved reviews yet. Sign in to share yours.</p>';

  var reviewForm = $("reviewForm");
  if (!CONTENT.length) {
    reviewForm.hidden = true;
  } else {
    var reviewVideoSearch = $("reviewVideoSearch"),
      reviewVideoSuggestions = $("reviewVideoSuggestions"),
      reviewVideoStatus = $("reviewVideoStatus"),
      selectedReviewVideoId = "",
      reviewStars = $("reviewStars"),
      ratingButtons = Array.prototype.slice.call(
        document.querySelectorAll("#reviewForm [data-rating]"),
      ),
      reviewText = $("reviewText"),
      reviewCounter = $("reviewCounter");
    function renderReviewVideoSuggestions() {
      selectedReviewVideoId = "";
      var query = reviewVideoSearch.value.trim().toLowerCase();
      if (!query) {
        reviewVideoSuggestions.innerHTML = "";
        reviewVideoSuggestions.hidden = true;
        reviewVideoSearch.setAttribute("aria-expanded", "false");
        reviewVideoStatus.textContent = "Start typing to find a video.";
        return;
      }
      var matches = CONTENT.filter(function (content) {
        return (
          content.title.toLowerCase().indexOf(query) !== -1 ||
          content.cat.toLowerCase().indexOf(query) !== -1
        );
      });
      if (!matches.length) {
        reviewVideoSuggestions.innerHTML = "";
        reviewVideoSuggestions.hidden = true;
        reviewVideoSearch.setAttribute("aria-expanded", "false");
        reviewVideoStatus.textContent = "No matching videos. Try another title or category.";
        return;
      }
      reviewVideoSuggestions.innerHTML = matches
        .slice(0, 6)
        .map(function (content) {
          return (
            '<button type="button" class="review-video-option" role="option" aria-selected="false" data-video-id="' +
            CX.esc(content.id) +
            '"><strong>' +
            CX.esc(content.title) +
            "</strong><small>" +
            CX.esc(content.cat + (content.genre ? " · " + content.genre : "")) +
            "</small></button>"
          );
        })
        .join("");
      reviewVideoSuggestions.hidden = false;
      reviewVideoSearch.setAttribute("aria-expanded", "true");
      reviewVideoStatus.textContent =
        matches.length > 6
          ? "Select one of the first 6 matching videos."
          : "Select the video you want to review.";
    }
    reviewVideoSearch.addEventListener("input", renderReviewVideoSuggestions);
    reviewVideoSearch.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        reviewVideoSuggestions.hidden = true;
        reviewVideoSearch.setAttribute("aria-expanded", "false");
      } else if (event.key === "ArrowDown" && !reviewVideoSuggestions.hidden) {
        var firstOption = reviewVideoSuggestions.querySelector("button");
        if (firstOption) {
          event.preventDefault();
          firstOption.focus();
        }
      } else if (
        event.key === "Enter" &&
        !reviewVideoSuggestions.hidden
      ) {
        var firstMatch = reviewVideoSuggestions.querySelector("button");
        if (firstMatch) {
          event.preventDefault();
          firstMatch.click();
        }
      }
    });
    reviewVideoSuggestions.addEventListener("click", function (event) {
      var option = event.target.closest("[data-video-id]");
      if (!option) return;
      var selected = CONTENT.filter(function (content) {
        return content.id === option.dataset.videoId;
      })[0];
      if (!selected) return;
      selectedReviewVideoId = selected.id;
      reviewVideoSearch.value = selected.title;
      reviewVideoSuggestions.hidden = true;
      reviewVideoSearch.setAttribute("aria-expanded", "false");
      reviewVideoStatus.textContent = "Selected: " + selected.title;
      reviewVideoSearch.focus();
    });
    function setRating(value) {
      reviewStars.value = value;
      ratingButtons.forEach(function (button) {
        var rating = Number(button.dataset.rating);
        button.classList.toggle("is-active", rating <= value);
        button.setAttribute("aria-pressed", String(rating === value));
      });
      $("reviewRatingLabel").textContent = value + " out of 5";
    }
    ratingButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        setRating(Number(button.dataset.rating));
      });
    });
    function updateReviewCounter() {
      reviewCounter.textContent = reviewText.value.length + " / 1000";
    }
    reviewText.addEventListener("input", updateReviewCounter);
    setRating(Number(reviewStars.value) || 5);
    AuthService.ready.then(function () {
      var signedIn = !!AuthService.currentUser();
      $("reviewAuthHint").hidden = signedIn;
      $("reviewSubmit").disabled = !signedIn;
    });
    reviewForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      var message = $("reviewMessage");
      message.textContent = "";
      if (!selectedReviewVideoId) {
        message.className = "msg err";
        message.textContent = "Type a video title and select it from the suggestions.";
        reviewVideoSearch.focus();
        return;
      }
      try {
        await AuthService.ready;
        if (!AuthService.currentUser()) {
          message.className = "msg err";
          message.textContent = "Please log in to submit a review.";
          return;
        }
        var response = await fetch("/api/reviews", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            "X-Requested-With": "cx-viewer",
          },
          body: JSON.stringify({
            contentId: selectedReviewVideoId,
            stars: Number($("reviewStars").value),
            text: $("reviewText").value.trim(),
          }),
        });
        var result = await response.json().catch(function () {
          return {};
        });
        if (!response.ok) throw new Error(result.error || "Review submit nahi hua.");
        reviewForm.reset();
        selectedReviewVideoId = "";
        reviewVideoSuggestions.innerHTML = "";
        reviewVideoSuggestions.hidden = true;
        reviewVideoSearch.setAttribute("aria-expanded", "false");
        reviewVideoStatus.textContent = "Start typing to find a video.";
        setRating(5);
        updateReviewCounter();
        message.className = "msg ok";
        message.textContent = "Review submitted. It will appear after admin approval.";
      } catch (error) {
        message.className = "msg err";
        message.textContent = error.message || "Review submit nahi hua.";
      }
    });
  }

  var watchlistBadge = $("watchlistBadge");
  function updateWatchlistBadge() {
    watchlistBadge.textContent = CXW.list().length;
  }
  updateWatchlistBadge();
  document.addEventListener("cx:saved", updateWatchlistBadge);
  document.addEventListener("click", function (event) {
    var remind = event.target.closest(".remind-button");
    if (remind) {
      var active = remind.classList.toggle("is-set");
      remind.innerHTML = active
        ? "✓ &nbsp; Reminder Set"
        : "♧ &nbsp; Remind Me";
    }
  });
});
/* ===== HOMEPAGE INTERACTIONS END ===== */
