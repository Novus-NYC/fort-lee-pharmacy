export type LightScene = "window" | "foil" | "counter" | "beacon"

const sceneIndex: Record<LightScene, number> = { window: 0, foil: 1, counter: 2, beacon: 3 }
const entranceDuration = 1800
const interactionDuration = 480

const vertexSource = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const fragmentSource = `
precision mediump float;

varying vec2 v_uv;
uniform vec2 u_size;
uniform vec2 u_pointer;
uniform float u_progress;
uniform float u_interaction;
uniform int u_scene;

float glow(float distance, float width) {
  float falloff = distance / width;
  return exp(-falloff * falloff);
}

// Keep the canvas transparent outside the reflections so the real photographs,
// lettering and foil relief remain visible underneath it.
vec4 light(vec4 under, vec3 color, float alpha) {
  float combined = alpha + under.a * (1.0 - alpha);
  vec3 rgb = (color * alpha + under.rgb * under.a * (1.0 - alpha)) / max(combined, 0.001);
  return vec4(rgb, combined);
}

void main() {
  vec2 p = v_uv;
  vec2 aspect = vec2(u_size.x / u_size.y, 1.0);
  float eased = u_progress * u_progress * (3.0 - 2.0 * u_progress);
  float arrival = sin(3.14159 * eased);
  vec2 cursor = (u_pointer - 0.5) * u_interaction;
  vec4 outLight = vec4(0.0);

  if (u_scene == 0) {
    // A broad glass reflection followed by two fine, chromatic edges.
    float sweep = mix(-0.55, 1.38, eased);
    float axis = p.x - p.y * 0.43 + 0.05 * sin(p.y * 7.0) - cursor.x * 0.76;
    float daylight = glow(length((p - vec2(0.68, 0.80) - cursor * 0.25) * aspect), 0.61);
    float reflection = glow(axis - sweep, 0.14) * arrival;
    float rim = glow(axis - sweep + 0.055, 0.018) * arrival;
    float echo = glow(axis - sweep + 0.105, 0.026) * arrival;
    float touch = glow(length((p - u_pointer) * aspect), 0.36) * u_interaction;
    outLight = light(outLight, vec3(0.23, 0.58, 1.0), daylight * 0.13 + echo * 0.16);
    outLight = light(outLight, vec3(0.37, 0.83, 0.94), reflection * 0.24 + touch * 0.16);
    outLight = light(outLight, vec3(1.0, 0.62, 0.42), rim * 0.29);
  } else if (u_scene == 1) {
    // Specular highlights across the raised foil, clipped to the blister card.
    vec2 q = p - vec2(0.47, 0.52);
    q = mat2(0.966, -0.259, 0.259, 0.966) * (q * aspect);
    float plate = (1.0 - smoothstep(0.26, 0.31, abs(q.x)))
      * (1.0 - smoothstep(0.33, 0.38, abs(q.y)));
    float across = q.x + q.y * 0.55 - cursor.x * 0.6;
    float shine = glow(across - mix(-0.39, 0.4, eased), 0.08) * arrival;
    float ridge = glow(across - mix(-0.36, 0.43, eased), 0.016) * arrival;
    float resting = glow(across - 0.03 - cursor.y * 0.4, 0.14);
    outLight = light(outLight, vec3(0.68, 0.83, 1.0), plate * (shine * 0.42 + resting * (0.07 + 0.16 * u_interaction)));
    outLight = light(outLight, vec3(1.0, 0.93, 0.68), plate * ridge * 0.49);
  } else if (u_scene == 2) {
    // A warm patch of window light crossing the two documentary prints.
    vec2 center = vec2(mix(0.16, 0.68, eased), 0.72) + cursor * 0.32;
    float exposure = glow(length((p - center) * aspect), 0.54);
    float streak = glow(p.x + p.y * 0.48 - mix(0.43, 0.99, eased) - cursor.x, 0.11);
    outLight = light(outLight, vec3(1.0, 0.68, 0.32), exposure * (0.08 + arrival * 0.25 + u_interaction * 0.13));
    outLight = light(outLight, vec3(1.0, 0.93, 0.68), streak * arrival * 0.18);
  } else {
    // A pair of address beacon ripples and a steady glow at their source.
    vec2 center = vec2(0.67, 0.52) + cursor * 0.22;
    float distance = length((p - center) * aspect);
    float halo = glow(distance, 0.46);
    float ring = glow(distance - eased * 0.76, 0.017) * arrival;
    float echo = glow(distance - eased * 0.51, 0.012) * arrival;
    outLight = light(outLight, vec3(0.28, 0.57, 1.0), halo * (0.24 + u_interaction * 0.16) + ring * 0.32);
    outLight = light(outLight, vec3(1.0, 0.70, 0.45), echo * 0.46);
  }

  gl_FragColor = outLight;
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null

  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader

  gl.deleteShader(shader)
  return null
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = vertex && fragment ? gl.createProgram() : null

  if (program && vertex && fragment) {
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
  }

  if (vertex) gl.deleteShader(vertex)
  if (fragment) gl.deleteShader(fragment)
  if (!program || gl.getProgramParameter(program, gl.LINK_STATUS)) return program

  gl.deleteProgram(program)
  return null
}

export function createHeroLight(canvas: HTMLCanvasElement, scene: LightScene) {
  const surface = canvas.parentElement
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  })
  if (!surface || !gl) return null

  const program = createProgram(gl)
  const vertices = gl.createBuffer()
  if (!program || !vertices) {
    if (program) gl.deleteProgram(program)
    if (vertices) gl.deleteBuffer(vertices)
    return null
  }

  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

  const position = gl.getAttribLocation(program, "a_position")
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const size = gl.getUniformLocation(program, "u_size")
  const pointer = gl.getUniformLocation(program, "u_pointer")
  const progress = gl.getUniformLocation(program, "u_progress")
  const interaction = gl.getUniformLocation(program, "u_interaction")
  gl.uniform1i(gl.getUniformLocation(program, "u_scene"), sceneIndex[scene])

  let frame = 0
  let active = false
  let lost = false
  let lastFrame = 0
  let elapsed = 0
  let touchedAt = -Infinity
  let cursorX = 0.5
  let cursorY = 0.5
  let targetX = 0.5
  let targetY = 0.5

  function cancel() {
    cancelAnimationFrame(frame)
    frame = 0
    lastFrame = 0
  }

  function schedule() {
    if (active && !lost && !frame) frame = requestAnimationFrame(draw)
  }

  function draw(now: number) {
    frame = 0
    if (!gl || lost) return

    const step = lastFrame ? Math.min(now - lastFrame, 42) : 0
    lastFrame = now
    elapsed = Math.min(elapsed + step, entranceDuration)
    const response = Math.max(0, 1 - (now - touchedAt) / interactionDuration)
    cursorX += (targetX - cursorX) * 0.18
    cursorY += (targetY - cursorY) * 0.18

    const opening = elapsed / entranceDuration
    const lift = Math.sin(Math.PI * opening) * (1 - opening) * 2
    if (surface) {
      surface.style.setProperty("--art-x", ((cursorX - 0.5) * response * 1.2 + lift).toFixed(3))
      surface.style.setProperty("--art-y", ((0.5 - cursorY) * response * 1.2 - lift).toFixed(3))
    }

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(size, canvas.width, canvas.height)
    gl.uniform2f(pointer, cursorX, cursorY)
    gl.uniform1f(progress, opening)
    gl.uniform1f(interaction, response)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    canvas.dataset.lightReady = ""

    if (elapsed < entranceDuration || response > 0) schedule()
    else lastFrame = 0
  }

  function resize() {
    if (!surface) return
    const { width, height } = surface.getBoundingClientRect()
    if (!width || !height) return

    const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(900000 / (width * height)))
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    schedule()
  }

  function move(event: PointerEvent) {
    if (!active || event.pointerType === "touch" || !surface) return
    const rect = surface.getBoundingClientRect()
    targetX = (event.clientX - rect.left) / rect.width
    targetY = 1 - (event.clientY - rect.top) / rect.height
    touchedAt = performance.now()
    schedule()
  }

  function resetPlanes() {
    surface?.style.removeProperty("--art-x")
    surface?.style.removeProperty("--art-y")
  }

  function onContextLost() {
    lost = true
    cancel()
    resetPlanes()
    delete canvas.dataset.lightReady
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(surface)
  surface.addEventListener("pointermove", move, { passive: true })
  canvas.addEventListener("webglcontextlost", onContextLost)
  resize()

  return {
    setActive(value: boolean) {
      active = value
      if (value) {
        schedule()
      } else {
        cancel()
        resetPlanes()
      }
    },
    dispose() {
      active = false
      cancel()
      resizeObserver.disconnect()
      surface.removeEventListener("pointermove", move)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      resetPlanes()
      gl.deleteBuffer(vertices)
      gl.deleteProgram(program)
      delete canvas.dataset.lightReady
    },
  }
}
