"use strict";

// Presentation geometry only. Event coordinates and matrices come from Python.
function diagramLayout(state) {
  const xHalf = Math.max(5, Math.ceil(Math.max(3, Math.abs(state.x_prime)) * 1.2));
  const timeMax = Math.max(7, Math.ceil(Math.max(5, state.ct_prime) * 1.2));
  const timeMin = -0.75;
  const scale = Math.min(298 / (2 * xHalf), 274 / (timeMax - timeMin));
  const zeroY = 16 + (274 - (timeMax - timeMin) * scale) / 2 + timeMax * scale;
  return { xHalf, timeMax, timeMin, scale, zeroY };
}

function diagramMarkup(state) {
  const { xHalf, timeMax, timeMin, scale, zeroY } = diagramLayout(state);
  const number = value => (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3).replace('-', '−');
  const text = (x, y, content, color = '#586567', size = 10, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-family="system-ui,sans-serif">${content}</text>`;
  const line = (x1, y1, x2, y2, color, extra = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" ${extra}/>`;
  let markup = '';
  const views = [[3, 5, '#354047', 'x', 'ct'], [state.x_prime, state.ct_prime, '#11675f', 'x′', 'ct′']];
  views.forEach(([x, time, color, xLabel, timeLabel], index) => {
    const label = index === 0 ? 'Lab frame' : 'Moving frame';
    const coordinates = '(' + timeLabel + ', ' + xLabel + ') = (' +
      Number(time.toFixed(3)) + ', ' + Number(x.toFixed(3)) + ') ls';
    markup += `<figure><figcaption>${label}<span class="coordinates">${coordinates.replaceAll('-', '−')}</span></figcaption>`;
    markup += `<svg viewBox="${index * 344} 0 332 310" role="img" aria-label="${label}. ${timeLabel} = ${number(time)}, ${xLabel} = ${number(x)} light-seconds.">`;
    const cx = index * 344 + 163;
    const px = value => cx + value * scale;
    const py = value => zeroY - value * scale;
    const tick = Math.max(xHalf, timeMax) <= 10 ? 2 : Math.max(xHalf, timeMax) <= 25 ? 5 : 10;
    // Both panels retain identical scale in x and ct, even near |beta| = .99.
    const rayEnd = Math.min(xHalf, timeMax);
    for (let value = Math.ceil(-xHalf/tick)*tick; value <= xHalf; value += tick) {
      markup += line(px(value), py(timeMin), px(value), py(timeMax), '#d8dfde', 'opacity=".65"');
      if (value !== 0) markup += text(px(value), py(0)+16, String(value), '#586567', 9);
    }
    for (let value = tick; value <= timeMax; value += tick) {
      markup += line(px(-xHalf), py(value), px(xHalf), py(value), '#d8dfde', 'opacity=".65"');
      markup += text(px(0)-8, py(value)+3, String(value), '#586567', 9, 'end');
    }
    markup += line(px(-xHalf), py(0), px(xHalf), py(0), '#849190');
    markup += line(px(0), py(timeMin), px(0), py(timeMax), '#849190');
    markup += text(px(xHalf)-3, py(0)-9, xLabel, color, 12);
    markup += text(px(0)+10, py(timeMax)+4, timeLabel, color, 12, 'start');
    markup += text(px(0)-7, py(0)+16, '0', '#586567', 9);
    for (const direction of [-1, 1]) {
      markup += `<line class="light-ray" x1="${px(0)}" y1="${py(0)}" x2="${px(direction*rayEnd)}" y2="${py(rayEnd)}" stroke="#9ba6a5" stroke-dasharray="5 5" opacity=".75"/>`;
    }
    const limit = Math.min(xHalf, Math.sqrt(timeMax*timeMax-16));
    let curve = '';
    for (let k = 0; k <= 180; k++) {
      const xx = -limit + k/180*2*limit;
      curve += `${k ? 'L' : 'M'}${px(xx).toFixed(3)},${py(Math.sqrt(xx*xx+16)).toFixed(3)}`;
    }
    markup += `<path d="${curve}" fill="none" stroke="${'#889e9a'}" stroke-width="1.8"/>`;
    markup += line(px(0), py(0), px(x), py(time), color, 'stroke-width="2.2"');
    markup += line(px(x), py(time), px(x), py(0), color, 'stroke-dasharray="3 4" opacity=".45"');
    markup += line(px(x), py(time), px(0), py(time), color, 'stroke-dasharray="3 4" opacity=".45"');
    markup += `<circle class="event-point" cx="${px(x)}" cy="${py(time)}" r="5" fill="${color}" stroke="#fdfdfb" stroke-width="2"/>`;
    markup += text(Math.min(px(xHalf)-27, Math.max(px(-xHalf)+27, px(x))), py(time)-19, 'E', color, 13);
    markup += '</svg></figure>';
  });
  return markup;
}
