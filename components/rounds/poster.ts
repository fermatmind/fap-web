import type { Match } from "./match";
// Paper cut-outs in a 1080 × 1440 print coordinate system.
const heads = [
  "M-215 25 Q-195 -124 -60 -118 L-145 -190 Q-15 -190 68 -124 Q210 -120 248 38 L174 41 Q80 191 -100 136Z",
  "M-204 57 L-287 -121 L-126 -59 Q28 -228 228 0 Q82 208 -126 89 L-249 151Z",
  "M-173 -44 Q-267 -148 -118 -146 Q-4 -192 113 -144 Q265 -150 179 -37 Q245 168 0 159 Q-260 148 -173 -44Z",
  "M-213 7 Q-185 -185 10 -145 Q153 -135 200 3 L270 -66 L261 70 L185 75 Q129 167 -83 152 Q-224 132 -213 7Z",
  "M-207 -196 L-51 -108 L64 -108 L212 -204 L182 -11 L232 36 L0 173 L-228 36 L-187 -11Z",
  "M-305 -77 Q-181 -25 -64 -133 L-22 -197 L0 -123 L41 -195 L61 -126 Q190 -24 303 -77 Q229 99 0 168 Q-208 113 -305 -77Z",
  "M-195 57 Q-231 -57 -139 -81 L-171 -181 L-80 -109 Q91 -203 191 -28 L269 -133 L267 75 L165 45 Q-57 256 -195 57Z",
  "M-181 -26 C-260 -164 -87 -216 -43 -126 L44 -126 C88 -212 245 -164 180 -24 C322 218 -309 220 -181 -26Z",
  "M-178 76 Q-229 -55 -67 -119 L-55 -235 L18 -180 L90 -202 L62 -104 Q164 -74 172 -12 L316 45 L144 51 Q-13 239 -178 76Z",
  "M-199 -156 Q-129 -202 -64 -118 L65 -118 Q118 -205 195 -162 L174 -58 Q260 130 0 161 Q-248 119 -181 -63Z",
  "M-191 3 Q-176 -142 -32 -132 C-179 -328 -212 -146 -117 -170 Q-125 -217 -92 -188 L0 -275 L91 -191 Q196 -202 123 -105 Q275 162 0 155 Q-241 126 -191 3Z",
  "M-155 -65 Q-276 -250 -171 -199 L-44 -122 L38 -122 Q250 -302 169 -58 Q297 152 0 148 Q-306 146 -155 -65Z",
  "M-168 -95 Q-241 -198 -83 -177 L0 -118 L87 -181 Q227 -187 169 -80 Q194 170 0 167 Q-212 131 -168 -95Z",
  "M-155 -67 Q-146 -152 -20 -148 L-62 -244 L11 -198 L74 -243 L47 -140 Q186 -112 154 45 L198 112 L94 95 L0 174 L-105 97 L-209 126Z",
  "M-192 -117 Q-255 -205 -83 -143 L0 -198 L79 -141 Q238 -218 198 -102 Q241 163 0 175 Q-261 153 -192 -117Z",
  "M-224 -89 L-72 -124 L-103 -205 L29 -166 L115 -229 L84 -110 L211 -82 L183 118 L0 159 L-191 115Z",
  "M-189 12 C-266 -316 -85 -332 -53 -107 L52 -107 C79 -335 248 -283 175 0 Q217 156 0 164 Q-231 156 -189 12Z",
  "M-243 -98 L-78 -82 L0 -216 L63 -91 L227 -140 L185 42 L104 153 L-114 141 L-178 38Z",
  "M-202 -121 Q0 -57 202 -125 L187 61 L81 170 L0 143 L-84 170 L-190 57Z",
  "M-205 -6 L-254 -158 L-89 -100 L0 -188 L83 -113 L258 -161 L197 3 Q184 125 0 175 Q-201 136 -205 -6Z",
  "M-187 -105 L-70 -119 L-103 -258 L0 -166 L128 -258 L64 -117 L196 -97 Q204 156 0 157 Q-211 128 -187 -105Z",
  "M-208 -26 Q-242 -167 -119 -155 L-126 -214 L0 -165 L129 -226 L124 -149 Q248 -168 213 -11 L121 116 L0 167 L-116 113Z",
  "M-195 -61 L-237 -133 L-120 -123 L-80 -208 L0 -157 L75 -207 L119 -122 L248 -157 L188 -57 L224 33 L0 163 L-223 32Z",
  "M-251 -17 L-154 -180 L-26 -139 L65 -230 L81 -131 L206 -162 L179 13 L249 117 L0 157 L-234 113Z",
  "M-212 -21 L-210 -161 L-121 -129 L-90 -173 L0 -121 L92 -168 L120 -124 L209 -167 L209 -16 Q261 165 0 164 Q-250 157 -212 -21Z",
  "M-224 45 Q-181 -148 4 -137 L72 -245 L117 -102 L233 -76 Q240 94 87 130 Q-151 193 -224 45Z",
  "M-159 -56 L-264 -134 L-134 -131 L-188 -270 L-111 -198 L-86 -264 L-56 -111 L49 -111 L91 -261 L121 -198 L184 -269 L131 -127 L259 -147 L153 -50 L118 107 L0 190 L-126 102Z",
  "M-136 -104 Q-304 -179 -244 110 L-172 77 Q0 254 174 78 L249 117 Q304 -186 132 -102 Q0 -197 -136 -104Z",
  "M-209 -177 L-68 -98 L0 -163 L63 -99 L202 -178 L181 6 L219 80 L0 158 L-228 76 L-189 5Z",
  "M-209 -1 C-168 -211 157 -219 206 -7 Q258 131 0 172 Q-259 120 -209 -1Z",
  "M-184 -39 Q-138 -159 -35 -121 L-12 -257 L52 -131 L176 -66 L262 19 L135 54 L31 172 L-165 81Z",
  "M-260 -132 L-111 -86 L0 -216 L94 -89 L263 -136 L196 34 L0 182 L-200 29Z",
  "M-171 -51 Q-285 -291 -171 -247 L-55 -132 L61 -132 L175 -245 Q291 -283 174 -49 Q191 151 0 175 Q-189 145 -171 -51Z",
  "M-214 -102 L-142 -117 L-96 -205 L0 -173 L100 -203 L150 -123 L212 -108 L199 -36 L263 46 L187 82 L139 170 L60 144 L0 203 L-63 145 L-145 178 L-176 90 L-263 46 L-199 -20Z",
  "M0 -242 L72 -99 L226 -119 L160 15 L226 142 L66 109 L0 198 L-71 112 L-230 136 L-161 15 L-226 -119 L-70 -98Z",
  "M-179 -152 L-82 -124 L0 -164 L90 -116 L179 -149 L213 36 L0 156 L-206 33Z",
  "M-200 4 Q-224 -184 -61 -130 L0 -164 L84 -118 Q224 -169 208 44 L0 178Z",
  "M-230 -124 H231 L201 90 L0 167 L-214 100Z",
  "M-189 -101 L-74 -165 L0 -115 L77 -165 L190 -119 L215 64 L0 156 L-222 55Z",
  "M-182 -99 Q-86 -219 0 -131 Q176 -210 181 -56 L238 18 L0 173 L-239 19Z",
  "M-193 -135 L-48 -111 L0 -188 L55 -109 L196 -136 L153 -21 L224 83 L0 158 L-237 67 L-149 -34Z",
];
export function draw(
  canvas: HTMLCanvasElement,
  { f, row, col }: Match,
  name: string,
  score: string,
  line: string,
  label: string,
) {
  canvas.width = 1080;
  canvas.height = 1440;
  const c = canvas.getContext("2d");
  if (!c) throw Error("Canvas unavailable");
  const n = { R: 0, C: 6, W: 14, D: 35, T: 24 }[f] + row;
  const h = (n * 137 + col * 47 + "RCWDT".indexOf(f) * 21) % 360,
    ink = "#111a33",
    paper = "#fff5dc",
    main = "hsl(" + h + " 70% 63%)",
    light = "hsl(" + ((h + 48) % 360) + " 94% 77%)";
  function path(d: string, color: string, w = 0) {
    const p = new Path2D(d);
    if (w) {
      c!.strokeStyle = color;
      c!.lineWidth = w;
      c!.stroke(p);
    } else {
      c!.fillStyle = color;
      c!.fill(p);
    }
  }
  function dot(x: number, y: number, r: number, color: string) {
    c!.beginPath();
    c!.arc(x, y, r, 0, Math.PI * 2);
    c!.fillStyle = color;
    c!.fill();
  }
  c.fillStyle = ink;
  c.fillRect(0, 0, 1080, 1440);
  c.save();
  c.translate(540, 490);
  const sky = c.createLinearGradient(-380, -360, 380, 345);
  sky.addColorStop(0, light);
  sky.addColorStop(1, main);
  c.fillStyle = sky;
  c.beginPath();
  c.moveTo(-395, -345);
  c.arcTo(485, -345, 485, 345, 90);
  c.arcTo(485, 345, -485, 345, 90);
  c.arcTo(-485, 345, -485, -345, 90);
  c.arcTo(-485, -345, 485, -345, 90);
  c.closePath();
  c.fill();
  c.clip();
  dot(195 - 70 * col, -88, 300, paper);
  for (let i = 0; i < 28; i++)
    dot(
      ((i * 211 + n * 73) % 950) - 475,
      ((i * 91 + n * 47) % 650) - 325,
      3 + (i % 6),
      ink,
    );
  const landscape = [
    "M-500 140 L-360 -115 L-206 63 L119 -107 L235 27 L388 -174 L500 -92 V360 H-500Z",
    "M-500 -70 Q-200 222 0 36 T500 -20 V360 H-500Z",
    "M-500 -170 H-360 V-46 H-218 V47 H260 V-100 H395 V-236 H500 V360 H-500Z",
    "M-500 89 L-100 -104 L480 105 L500 360 H-500Z",
    "M-500 100 Q-430 -257 -278 -12 T222 20 Q441 -199 500 -33 V360 H-500Z",
    "M-500 -70 L-430 62 L-303 -157 L-80 146 L261 -19 L315 -134 L367 25 L500 -160 V360 H-500Z",
  ];
  path(landscape[col], ink);
  function mascot(x: number, y: number, scale: number, angle: number) {
    c!.save();
    c!.translate(x, y);
    c!.scale(scale, scale);
    c!.rotate(angle);
    path(
      [
        "M-210 250 Q-178 66 0 62 Q204 84 210 270 L0 379Z",
        "M-318 146 Q-107 69 0 71 Q231 87 279 302 L0 297Z",
        "M-307 316 L-80 59 L83 69 L302 368Z",
        "M-198 337 L-106 51 L67 76 L297 185 L107 292Z",
        "M-273 240 Q-87 64 0 54 Q105 111 156 319 L0 334Z",
        "M-234 285 L-130 46 L137 61 L223 295Z",
      ][col],
      light,
    );
    path(heads[n], ink, 30);
    path(heads[n], main);
    c!.save();
    c!.clip(new Path2D(heads[n]));
    path("M-266 -91 Q-77 91 248 -87 L250 204 H-266Z", light);
    const masks = [
      "M-180 -77 Q0 -128 180 -77 L133 47 L0 12 L-133 47Z",
      "M-191 -58 Q0 15 191 -58 L130 70 L0 35 L-130 70Z",
      "M-171 -105 L0 -19 L179 -110 L138 34 L0 66 L-143 36Z",
      "M-176 -83 Q-25 10 164 -77 L156 30 Q0 -6 -170 68Z",
      "M-195 -7 L-106 -110 L0 -25 L109 -116 L187 0 L112 66 L0 33 L-118 61Z",
      "M-139 -90 L-50 -90 L0 -40 L50 -90 L150 -90 L184 34 L0 21 L-176 31Z",
    ];
    path(masks[(n + col) % 6], col % 2 ? ink : main);
    for (const k of [-1, 1]) {
      const x = k * (72 + (n % 4) * 8);
      if (col === 1 || col === 4) dot(x, 1, 56, ink);
      dot(x, 1, 49, paper);
      dot(x + (col - 2) * 6, -4 + (n % 3) * 5, 29, ink);
      dot(x + (col - 2) * 6 + 9, -12, 10, "white");
      if (col === 2 && k === 1)
        path("M40 -3 Q90 -34 140 -3 L138 13 L40 12Z", ink);
      if (col === 3) path("M-150 -61 L-65 -42 M65 -42 L150 -61", ink, 14);
      dot(k * 130, 62, 14, main);
    }
    path(
      [
        "M-32 62 Q0 102 32 62",
        "M-35 65 L4 79 L34 48",
        "M-24 58 L26 59",
        "M-27 62 Q0 32 28 65",
        "M-48 52 Q-24 86 0 60 Q21 87 46 51",
        "M-37 57 Q0 128 38 57Z",
      ][col],
      ink,
      11,
    );
    c!.restore();
    emblem(c!, { f, row, col }, ink, light, paper);
    c!.restore();
  }
  if (f === "D") {
    mascot(-202, -40, 0.79, col ? -0.24 : 0.23);
    mascot(200, 28, 0.77, col ? 0.22 : -0.22);
  } else
    mascot(
      [-40, 105, -80, 118, -100, 15][col],
      [-35, -25, -2, 4, 12, -14][col],
      1.11,
      [-0.15, 0.21, -0.31, 0.13, 0.32, -0.05][col],
    );
  c.translate(
    [215, -231, 240, -220, 249, 0][col],
    [187, 130, 112, 157, 70, 234][col],
  );
  c.rotate(0.07 * ((n % 7) - 3));
  const badge = [
    "M0 -100 L24 -27 L102 0 L24 26 L0 100 L-27 29 L-99 0 L-26 -27Z",
    "M-97 -40 L-49 -90 L0 -55 Q84 -130 99 -32 Q97 11 0 92 L-97 -11Z",
    "M-98 -73 L103 -16 L-43 94 L-33 20Z",
    "M-98 -10 L-10 -103 L98 -7 L0 105Z",
    "M-97 -85 L-22 -17 L0 -97 L37 -17 L106 -84 L71 74 H-74Z",
    "M-30 -95 L83 -95 L21 -16 L84 -16 L-68 96 L-19 20 L-84 17Z",
  ][col];
  path(badge, ink, 23);
  path(badge, paper);
  dot(0, 0, 18, main);
  c.restore();
  c.fillStyle = paper;
  c.textAlign = "center";
  function write(
    text: string,
    y: number,
    max: number,
    min: number,
    width = 930,
  ) {
    for (let size = max; size >= min; size--) {
      c!.font = "700 " + size + "px system-ui,sans-serif";
      if (c!.measureText(text).width <= width) {
        c!.fillText(text, 540, y);
        return;
      }
    }
    throw Error("Text overflow");
  }
  write("FERMATMIND    /    " + label, 102, 37, 23);
  write(name, 963, 78, 32);
  c.fillStyle = light;
  write(score, 1054, 47, 22);
  c.fillStyle = paper;
  write(line, 1185, 42, 20);
  c.fillStyle = main;
  c.fillRect(443, 1266, 194, 7);
  write("fermatmind.com", 1360, 34, 28);
}
// Every portrait wears a story-specific prop. The frame records the other
// dimension: trail and jump, duration, second interest, pair size or axis.
function emblem(
  c: CanvasRenderingContext2D,
  { f, row, col }: Omit<Match, "id">,
  dark: string,
  lit: string,
  accent: string,
) {
  c.save();
  c.translate(0, -144);
  const fill = (p: string, color = accent) => {
    const shape = new Path2D(p);
    c.lineJoin = "round";
    c.strokeStyle = dark;
    c.lineWidth = 10;
    c.stroke(shape);
    c.fillStyle = color;
    c.fill(shape);
  };
  const stroke = (p: string, color = dark, w = 8) => {
    c.lineWidth = w;
    c.lineCap = "round";
    c.strokeStyle = color;
    c.stroke(new Path2D(p));
  };
  if (f === "R") {
    const runs = [
      [0, 2, 3, 1, 2],
      [3, 2, 1, 2, 0],
      [3, 2, 0, 1, 2],
      [2, 1, 0, 1, 3],
      [2, 0, 1, 3, 2],
      [1, 3, 2, 0, 1],
    ][row];
    const tail = col > 2 ? -1 : 1;
    c.scale(tail, 1);
    fill(
      [
        "M-219 -19 Q-70 -155 167 -28 L134 14 Q0 -34 -219 -19Z",
        "M-209 0 L-56 -103 L-20 -45 L69 -116 L174 0Z",
        "M-184 17 L-145 -116 L-42 -83 L27 -166 L147 -105 L168 12Z",
      ][col % 3],
      lit,
    );
    const route = runs
      .map(
        (v, i) =>
          (i ? "L" : "M") +
          (i * 47 - 95) +
          " " +
          (-24 - v * (9 + (col % 3) * 7)),
      )
      .join(" ");
    stroke(route, dark, 9);
    if (col > 2) fill("M-109 -61 L-156 -34 L-115 -13 L-135 -34Z", accent);
  } else if (f === "C") {
    const symbol = [
      "M-15 0 L-15 -133 L-136 -12Z M7 -100 L116 -13 L7 -13Z",
      "M-151 7 Q-126 -148 -8 -65 Q119 -155 146 4 L105 0 Q93 -71 -2 -18 Q-97 -71 -108 5Z",
      "M-160 -127 Q-39 -126 0 -39 Q33 -121 166 -126 L67 -15 L0 12 L-65 -14Z",
      "M-200 -111 L39 -51 L72 -100 L84 -51 L150 -46 L98 -6 L108 35 L49 17Z",
      "M-23 8 Q-41 -101 -130 -55 Q-104 -130 -21 -75 L0 -166 L28 -79 Q111 -136 141 -53 Q43 -110 27 9Z",
      "M-146 -33 L-103 -97 L-70 -30 L-38 -93 L0 -25 L48 -97 L79 -33 L108 -99 L147 -26Z",
      "M-170 0 Q-118 -151 14 -108 Q-100 -65 8 -49 Q87 -167 171 -79 Q55 -85 122 12Z",
      "M0 -142 Q117 -52 22 -8 L-21 -8 Q-118 -57 0 -142Z",
    ][row];
    c.rotate((col - 2) * 0.11);
    fill(symbol, lit);
    for (let i = 0; i <= col; i++) {
      const x = (i - col / 2) * 33;
      stroke("M" + x + " 4v15", dark, 17);
      stroke("M" + x + " 4v15", accent, 8);
    }
  } else if (f === "W") {
    const props = [
      "M-94 -33 L99 -130 L129 -89 L-73 5 L-143 0Z",
      "M0 20 Q-175 -55 -90 -110 Q-39 -136 0 -85 Q63 -154 105 -87 Q127 -41 0 20Z",
      "M-119 3 L-119 -52 L0 -143 L119 -52 L119 3 L39 3 L36 -52 L-32 -52 L-35 3Z",
      "M-128 -108 H109 V19 H-128Z M-128 -85 H109 V-60 H-128Z",
      "M0 -149 L119 20 L0 -25 L-129 20Z",
      "M-65 34 L-35 -28 A58 58 0 1 1 5 -8 L-35 56Z",
      "M-138 -101 L-31 -115 L-10 -20 L87 -113 L132 -7 L21 19 L-85 8Z",
    ];
    fill(props[row], lit);
    if (row !== col && row !== 6) {
      c.translate(123, 11);
      c.scale(0.57, 0.57);
      fill(props[col]);
    }
  } else if (f === "D") {
    fill(
      [
        "M-191 -70 L-85 -154 L-85 -93 H84 V-154 L191 -70 L82 2 V-42 H-84 V2Z",
        "M-109 10 L-109 -101 L109 -101 V10Z M-57 -101 L122 -179 L-5 -103Z",
        "M-154 -107 L144 -107 L144 0 H-154Z",
        "M-151 -105 L135 -105 Q85 -53 135 5 L-151 5 Q-105 -53 -151 -105Z",
        "M-78 -106 L106 -165 V-33 C116 8 15 31 19 -21 Q25 -63 77 -55 V-109 L-47 -71 V-9 C-59 40 -150 30 -134 -11 Q-121 -44 -78 -36Z",
        "M0 -181 L36 -112 L146 -102 L60 -37 L91 37 L0 -12 L-91 37 L-54 -37 L-146 -102 L-35 -112Z",
      ][row],
      lit,
    );
    if (row === 2) stroke("M-143 -103 L-5 -28 L140 -103");
    if (row === 3) stroke("M46 -97 V0");
    if (row === 1) stroke("M-60 -48H-14 M38 -47h2");
  } else {
    const crowns = [
      "M-138 -8 Q-122 -152 -54 -93 L0 -153 L62 -91 Q137 -153 138 -8Z",
      "M-134 7 L-116 -83 L-14 -43 L-40 -158 L144 0Z",
      "M-170 2 V-54 H-98 V-93 H-19 V-135 H53 V-177 H129 V2Z",
      "M-130 -89 L0 -145 L130 -89 L0 25Z",
      "M-147 -112 L-121 -137 L122 -11 L91 19Z M-147 -11 L96 -133 L131 -97 L-121 22Z",
      "M-154 -82 L-64 -48 L0 -171 L64 -48 L154 -82 L113 0 H-113Z",
      "M-125 -124 H122 V0 H-125Z",
      "M-157 -77 L147 -161 L155 -120 L-147 -35Z M-143 -29 H158 V27 H-143Z",
      "M-153 -93 H-78 V-8 H-153Z M-42 -131 H42 V-8 H-42Z M79 -93 H152 V-8 H79Z",
      "M-87 26 V-171 L144 -109 L-63 -51 V26Z",
      "M0 -169 L110 -56 L0 34 L-110 -56Z",
    ];
    fill(crowns[row], lit);
    if (row === 6) stroke("M-85 -85 H85 M-85 -44 H85 M-25 -118 V-8");
    if (row < 10) {
      c.translate((row % 2 ? 1 : -1) * 107, -20);
      fill(
        [
          "M-38 -54 H38 L21 -30 Q85 49 0 49 Q-87 49 -21 -30Z",
          "M-54 -53 H50 V49 H-54Z",
          "M0 -72 L52 -12 L0 38 L-55 -13Z",
          "M-54 -49 H47 L34 51 H-66Z",
          "M-44 -49 H36 V39 H-44Z M-11 -79 H65 V11 H-11Z",
          "M-48 -54 H48 L-32 46 H37Z",
        ][col],
      );
      if (col === 1) stroke("M-23 -23 l1 1 M19 19 l1 1 M0 0l1 1", dark, 14);
    }
  }
  c.restore();
}
