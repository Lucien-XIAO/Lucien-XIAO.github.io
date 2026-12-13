/* Homepage hero: a quiet picture of the research.
   - a site-percolation configuration on the square lattice (nodes and bonds),
   - a simple random walk moving through it (it passes behind the portrait and
     the text: its trail is never drawn across the name or the introduction),
   - an interface: an integer height function with SOS-type dynamics that runs
     across the bottom of the hero. The lattice stops at it, so it is also the
     boundary between the hero and the rest of the page.
   Everything is drawn in the site accent colour and pauses when the hero is
   off screen or when the visitor prefers reduced motion. */
(function () {
  'use strict';

  window.addEventListener('DOMContentLoaded', function () {
    var hero = document.querySelector('[data-hero]');
    var canvas = document.getElementById('homeResearchCanvas');
    var nextSection = document.getElementById('about-me');
    if (!hero || !canvas || !nextSection) return;
    var copy = hero.querySelector('[data-hero-copy]');
    var portrait = hero.querySelector('[data-hero-portrait]');

    var context = canvas.getContext('2d');
    if (!context) return;

    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var width = 0;
    var height = 0;
    var pixelRatio = 1;
    var spacing = 52;
    var columns = 0;
    var rows = 0;
    var nodes = [];
    var trail = [];
    var walker = { column: 0, row: 0 };
    /* The interface lives on a finer grid than the lattice: heights[i] is the
       height (in units of `step`, positive is up) over the i-th strip of width
       `step`, measured from the line y = baseY. */
    var heights = [];
    var step = 13;
    var baseY = 0;
    var maxWalkerRow = 0;
    /* The box around the portrait and the text, in canvas coordinates. */
    var quietZone = null;
    var lastMeasure = 0;
    var accent = '#2f7380';
    var animationFrame = 0;
    var lastWalk = 0;
    var lastPercolationChange = 0;
    var lastInterfaceChange = 0;
    var heroVisible = true;
    var resizeTimer = 0;
    var scrollLocked = false;

    /* Inverse temperature of the interface: lower is rougher. */
    var INTERFACE_BETA = 0.85;
    /* How far (in steps) the interface may wander around its base line. */
    var INTERFACE_RANGE = 3;
    /* Lattice cells per interface strip. */
    var INTERFACE_REFINEMENT = 4;

    var nodeIndex = function (column, row) {
      return row * columns + column;
    };

    var pointFor = function (column, row) {
      return {
        x: column * spacing + spacing * 0.5,
        y: row * spacing + spacing * 0.5
      };
    };

    var refreshAccent = function () {
      var value = window.getComputedStyle(hero).getPropertyValue('--site-accent').trim();
      if (value) accent = value;
    };

    /* The text changes size with the language and the fonts, so the box is
       measured again from time to time rather than only on resize. It wraps
       the words themselves, not the (wider) column they sit in. */
    var measureQuietZone = function () {
      quietZone = null;
      if (!copy) return;
      var left = Infinity;
      var top = Infinity;
      var right = -Infinity;
      var bottom = -Infinity;
      var include = function (box) {
        if (!box || !box.width || !box.height) return;
        left = Math.min(left, box.left);
        top = Math.min(top, box.top);
        right = Math.max(right, box.right);
        bottom = Math.max(bottom, box.bottom);
      };
      var range = document.createRange();
      for (var index = 0; index < copy.children.length; index += 1) {
        range.selectNodeContents(copy.children[index]);
        include(range.getBoundingClientRect());
      }
      if (portrait) include(portrait.getBoundingClientRect());
      if (right <= left || bottom <= top) return;

      var heroBox = hero.getBoundingClientRect();
      var margin = 14;
      quietZone = {
        x: left - heroBox.left - margin,
        y: top - heroBox.top - margin,
        width: right - left + margin * 2,
        height: bottom - top + margin * 2
      };
    };

    var clampHeight = function (value) {
      return Math.max(-INTERFACE_RANGE, Math.min(INTERFACE_RANGE, value));
    };

    /* y-coordinate of the interface above the point x. */
    var interfaceY = function (x) {
      if (!heights.length) return height;
      var index = Math.max(0, Math.min(heights.length - 1, Math.floor(x / step)));
      return baseY - heights[index] * step;
    };

    /* A lattice site is drawn only when it lies clear of the interface. */
    var isAbove = function (column, row) {
      if (column < 0 || column >= columns || row < 0 || row >= rows) return false;
      var point = pointFor(column, row);
      return point.y + 4 < interfaceY(point.x);
    };

    var createInterface = function () {
      step = spacing / INTERFACE_REFINEMENT;
      /* Keep the interface in the band the stylesheet leaves free below the copy. */
      var band = Math.max(112, Math.min(150, height * 0.15));
      baseY = Math.round((height - band) / step) * step;
      heights = [];
      var value = 0;
      var strips = Math.ceil(width / step);
      for (var index = 0; index < strips; index += 1) {
        var draw = Math.random();
        if (draw < 0.27) value += 1;
        else if (draw < 0.54) value -= 1;
        value = clampHeight(value);
        heights.push(value);
      }
      /* The walk stays in the rows that the interface can never reach. */
      maxWalkerRow = Math.max(0, Math.floor((baseY - INTERFACE_RANGE * step - 8 - spacing * 0.5) / spacing));
    };

    var createField = function () {
      columns = Math.ceil(width / spacing);
      rows = Math.ceil(height / spacing);
      nodes = [];

      for (var row = 0; row < rows; row += 1) {
        for (var column = 0; column < columns; column += 1) {
          nodes.push(Math.random() < 0.57);
        }
      }

      createInterface();

      walker = {
        column: Math.max(0, Math.min(columns - 1, Math.floor(columns * 0.18))),
        row: Math.max(0, Math.min(maxWalkerRow, Math.floor(rows * 0.7)))
      };
      trail = [{ column: walker.column, row: walker.row }];
    };

    var resizeCanvas = function () {
      var bounds = hero.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      spacing = width < 640 ? 38 : 52;

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      refreshAccent();
      measureQuietZone();
      createField();
      drawField(0);
    };

    var drawConnection = function (from, to) {
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
    };

    /* The interface as a lattice path: a flat piece over each strip and a
       vertical step wherever neighbouring heights differ. */
    var traceInterface = function () {
      context.moveTo(0, baseY - heights[0] * step);
      for (var index = 0; index < heights.length; index += 1) {
        var y = baseY - heights[index] * step;
        if (index > 0) context.lineTo(index * step, y);
        context.lineTo((index + 1) * step, y);
      }
    };

    var drawInterface = function () {
      if (!heights.length) return;

      /* A faint wash over the upper phase. */
      context.globalAlpha = 0.032;
      context.beginPath();
      traceInterface();
      context.lineTo(width, 0);
      context.lineTo(0, 0);
      context.closePath();
      context.fill();

      context.globalAlpha = 0.42;
      context.lineWidth = 1.2;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      traceInterface();
      context.stroke();
    };

    var drawField = function (time) {
      context.clearRect(0, 0, width, height);
      context.strokeStyle = accent;
      context.fillStyle = accent;
      context.lineWidth = 0.8;
      context.lineCap = 'butt';
      context.lineJoin = 'miter';
      context.globalAlpha = 0.09;
      context.beginPath();

      for (var row = 0; row < rows; row += 1) {
        for (var column = 0; column < columns; column += 1) {
          if (!isAbove(column, row) || !nodes[nodeIndex(column, row)]) continue;
          var point = pointFor(column, row);

          if (isAbove(column + 1, row) && nodes[nodeIndex(column + 1, row)]) {
            drawConnection(point, pointFor(column + 1, row));
          }
          if (isAbove(column, row + 1) && nodes[nodeIndex(column, row + 1)]) {
            drawConnection(point, pointFor(column, row + 1));
          }
        }
      }
      context.stroke();

      for (var nodeRow = 0; nodeRow < rows; nodeRow += 1) {
        for (var nodeColumn = 0; nodeColumn < columns; nodeColumn += 1) {
          if (!isAbove(nodeColumn, nodeRow)) continue;
          var active = nodes[nodeIndex(nodeColumn, nodeRow)];
          var node = pointFor(nodeColumn, nodeRow);
          var pulse = active ? 0.025 * Math.sin(time * 0.0015 + nodeColumn * 0.7 + nodeRow * 0.4) : 0;
          context.globalAlpha = active ? 0.16 + pulse : 0.035;
          context.beginPath();
          context.arc(node.x, node.y, active ? 1.5 : 0.8, 0, Math.PI * 2);
          context.fill();
        }
      }

      drawInterface();

      /* The walk is drawn everywhere except behind the portrait and the text. */
      context.save();
      if (quietZone) {
        context.beginPath();
        context.rect(0, 0, width, height);
        context.rect(quietZone.x, quietZone.y, quietZone.width, quietZone.height);
        context.clip('evenodd');
      }

      if (trail.length > 1) {
        context.globalAlpha = 0.3;
        context.lineWidth = 1.45;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.beginPath();
        var first = pointFor(trail[0].column, trail[0].row);
        context.moveTo(first.x, first.y);
        for (var step = 1; step < trail.length; step += 1) {
          var next = pointFor(trail[step].column, trail[step].row);
          context.lineTo(next.x, next.y);
        }
        context.stroke();
      }

      var last = trail[trail.length - 1];
      if (last) {
        var current = pointFor(last.column, last.row);
        context.globalAlpha = 0.58;
        context.beginPath();
        context.arc(current.x, current.y, 2.8, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
      context.globalAlpha = 1;
    };

    var advanceWalker = function () {
      var directions = [
        { column: 1, row: 0 },
        { column: -1, row: 0 },
        { column: 0, row: 1 },
        { column: 0, row: -1 }
      ];
      var options = directions.filter(function (direction) {
        var column = walker.column + direction.column;
        var row = walker.row + direction.row;
        return column >= 0 && column < columns && row >= 0 && row <= maxWalkerRow;
      });
      var direction = options[Math.floor(Math.random() * options.length)];
      if (!direction) return;

      walker.column += direction.column;
      walker.row += direction.row;
      trail.push({ column: walker.column, row: walker.row });
      if (trail.length > 30) trail.shift();
    };

    var changePercolation = function () {
      var changes = Math.max(1, Math.round(nodes.length * 0.006));
      for (var count = 0; count < changes; count += 1) {
        var index = Math.floor(Math.random() * nodes.length);
        nodes[index] = !nodes[index];
      }
    };

    /* One Metropolis step for the SOS energy, the sum of |h(i) - h(i + 1)|. */
    var changeInterface = function () {
      var strips = heights.length;
      if (strips < 2) return;
      var index = Math.floor(Math.random() * strips);
      var current = heights[index];
      var proposal = clampHeight(current + (Math.random() < 0.5 ? 1 : -1));
      if (proposal === current) return;

      var energy = function (value) {
        var total = 0;
        if (index > 0) total += Math.abs(value - heights[index - 1]);
        if (index + 1 < strips) total += Math.abs(value - heights[index + 1]);
        return total;
      };
      var delta = energy(proposal) - energy(current);
      if (delta <= 0 || Math.random() < Math.exp(-INTERFACE_BETA * delta)) {
        heights[index] = proposal;
      }
    };

    var animate = function (time) {
      if (!heroVisible || motionQuery.matches) {
        animationFrame = 0;
        return;
      }

      if (time - lastWalk > 360) {
        advanceWalker();
        lastWalk = time;
      }
      if (time - lastPercolationChange > 900) {
        changePercolation();
        lastPercolationChange = time;
      }
      if (time - lastInterfaceChange > 140) {
        changeInterface();
        lastInterfaceChange = time;
      }
      if (time - lastMeasure > 800) {
        measureQuietZone();
        lastMeasure = time;
      }

      drawField(time);
      animationFrame = window.requestAnimationFrame(animate);
    };

    var startAnimation = function () {
      if (animationFrame || motionQuery.matches || !heroVisible) {
        drawField(0);
        return;
      }
      animationFrame = window.requestAnimationFrame(animate);
    };

    var stopAnimation = function () {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    var scrollToNext = function () {
      if (scrollLocked) return;
      scrollLocked = true;
      nextSection.scrollIntoView({
        behavior: motionQuery.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      window.setTimeout(function () {
        scrollLocked = false;
      }, motionQuery.matches ? 100 : 780);
    };

    var cue = hero.querySelector('[data-home-scroll-next]');
    if (cue) {
      cue.addEventListener('click', function (event) {
        event.preventDefault();
        scrollToNext();
      });
    }

    // Keep the animated hero, but let wheel, touch and keyboard scrolling remain native.
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible) startAnimation();
        else stopAnimation();
      }, { threshold: 0.02 });
      observer.observe(hero);
    }

    var handleMotionChange = function () {
      if (motionQuery.matches) {
        stopAnimation();
        drawField(0);
      } else {
        startAnimation();
      }
    };
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', handleMotionChange);
    else if (motionQuery.addListener) motionQuery.addListener(handleMotionChange);

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 120);
    });

    var themeObserver = new MutationObserver(function () {
      refreshAccent();
      measureQuietZone();
      drawField(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'lang']
    });

    resizeCanvas();
    startAnimation();
  });
})();
