const hubCards = document.querySelectorAll(".hub-card");

const genres = [
  "horror",
  "musical",
  "comedy",
  "action",
  "scifi",
  "romance"
];

if (hubCards.length > 0) {

  document.body.classList.add("hub-active");

  hubCards.forEach(card => {
    card.addEventListener("click", () => {
      const index = Number(card.dataset.start);

      if (genres[index]) {
        window.location.href = `${genres[index]}.html`;
      }
    });
  });
}

function createChart(selector, data, criticColor, audienceColor) {

  const margin = { top: 60, right: 40, bottom: 140, left: 70 };

  const width = window.innerWidth * 0.9 - margin.left - margin.right;
  const height = 700 - margin.top - margin.bottom;

  const svg = d3.select(selector)
    .append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const x = d3.scaleBand()
    .domain(data.map(d => d.genre))
    .range([0, width])
    .padding(0.25);

  const y = d3.scaleLinear()
    .domain([0, 100])
    .range([height, 0]);

  g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x));

  g.append("g")
    .call(d3.axisLeft(y));

  const tooltip = d3.select("#barTooltip");

  function showTooltip(event, d) {
    const tooltipWidth = 320;
    const tooltipHeight = 400;

    let xPos = event.pageX + 15;
    let yPos = event.pageY - 60;

    if (xPos + tooltipWidth > window.innerWidth) {
      xPos = event.pageX - tooltipWidth - 15;
    }

    if (yPos + tooltipHeight > window.innerHeight) {
      yPos = event.pageY - tooltipHeight - 15;
    }

    tooltip
      .style("opacity", 1)
      .html(`<img src="${d.img || ""}" />`)
      .style("left", xPos + "px")
      .style("top", yPos + "px");
  }

  function hideTooltip() {
    tooltip.style("opacity", 0);
  }

  g.selectAll(".critic")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d.genre))
    .attr("y", d => y(d.critic))
    .attr("width", x.bandwidth() / 2)
    .attr("height", d => height - y(d.critic))
    .attr("fill", criticColor)
    .style("cursor", "pointer")
    .on("mousemove", showTooltip)
    .on("mouseleave", hideTooltip);

  g.selectAll(".audience")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d.genre) + x.bandwidth() / 2)
    .attr("y", d => y(d.audience))
    .attr("width", x.bandwidth() / 2)
    .attr("height", d => height - y(d.audience))
    .attr("fill", audienceColor)
    .style("cursor", "pointer")
    .on("mousemove", showTooltip)
    .on("mouseleave", hideTooltip);
}

if (document.getElementById("horrorChart")) {

  const horrorData = [
    { genre: "Psychological Horror", critic: 82, audience: 69, img: "images/phsyco.jpg" },
    { genre: "Creature Horror", critic: 68, audience: 81, img: "images/Creature.jpg" },
    { genre: "Slasher Horror", critic: 58, audience: 78, img: "images/slasher.jpg" },
    { genre: "Found Footage Horror", critic: 63, audience: 74, img: "images/ff.jpg" },
    { genre: "Arthouse Horror", critic: 86, audience: 64, img: "images/Arthouse.jpg" },
    { genre: "Body Horror", critic: 71, audience: 67, img: "images/bh.jpg" }
  ];

  createChart("#horrorChart", horrorData, "#990000", "#d9d9d9");
}


if (document.getElementById("musicalChart")) {

  const musicalData = [
    { genre: "Jukebox Musical", critic: 70, audience: 82, img: "images/jb.jpg" },
    { genre: "Traditional Musical", critic: 82, audience: 77, img: "images/t.jpg" },
    { genre: "Animated Musical", critic: 88, audience: 90, img: "images/a.jpg" },
    { genre: "Biopic Musical", critic: 78, audience: 81, img: "images/b.jpg" },
    { genre: "Musical Fantasy", critic: 85, audience: 76, img: "images/f.jpg" }
  ];

  createChart("#musicalChart", musicalData, "#ffd700", "#ff4dd2");
}

if (document.getElementById("scifiChart")) {

  const sciFiData = [
    { genre: "Cyberpunk", critic: 84, audience: 76, img: "images/sc.jpg" },
    { genre: "Time Travel", critic: 86, audience: 82, img: "images/tt.jpg" },
    { genre: "Space Opera", critic: 80, audience: 91, img: "images/so.jpg" },
    { genre: "Dystopian/Post-Apocalyptic", critic: 83, audience: 79, img: "images/da.jpg" },
    { genre: "Space Western", critic: 75, audience: 88, img: "images/ws.jpg" }
  ];

  createChart("#scifiChart", sciFiData, "#005066", "#78cce2");
}

if (document.getElementById("romanceChart")) {

  const romanceData = [
    { genre: "Romantic Comedy", critic: 74, audience: 88, img: "images/rc.jpg" },
    { genre: "Teen Romance", critic: 62, audience: 86, img: "images/tr.jpg" },
    { genre: "Historical Romance", critic: 86, audience: 79, img: "images/hr.jpg" },
    { genre: "Fantasy Romance", critic: 80, audience: 84, img: "images/fr.jpg" },
    { genre: "Romantic Drama", critic: 90, audience: 81, img: "images/dr.jpg" }
  ];

  createChart("#romanceChart", romanceData, "#811331", "#F88379");
}

if (document.getElementById("actionChart")) {

  const actionData = [
    { genre: "Superhero Action", critic: 72, audience: 88, img: "images/sua.jpg" },
    { genre: "Spy Actin", critic: 85, audience: 79, img: "images/sa.jpg" },
    { genre: "Martial Arts", critic: 78, audience: 86, img: "images/maa.jpg" },
    { genre: "Military Action", critic: 80, audience: 74, img: "images/ma.jpg" },
    { genre: "Car Chase Films", critic: 70, audience: 83, img: "images/cca.jpg" }
  ];

  createChart("#actionChart", actionData, "#FEE12B", "#008ECC");
}


document.querySelectorAll(".flip-video").forEach(container => {
  const videos = container.querySelectorAll("video");
  let index = 0;

  container.addEventListener("click", () => {
    videos[index].classList.remove("active");
    index = (index + 1) % videos.length;
    videos[index].classList.add("active");
  });
});

