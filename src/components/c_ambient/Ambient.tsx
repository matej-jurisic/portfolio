import { useEffect, useRef } from "react";
import styles from "./Ambient.module.css";
import { ambient } from "./ambientColor";

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

// Soft folds of light, brightest at the top right, away from the text.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 color;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec2 uv = gl_FragCoord.xy / size;
    vec2 p = (gl_FragCoord.xy - 0.5 * size) / size.y * 1.15;
    float t = time * 0.07;
    p = mat2(0.86, -0.5, 0.5, 0.86) * p;

    for (int i = 1; i < 5; i++) {
        float n = float(i);
        p.x += 0.42 / n * sin(n * 1.5 * p.y + t * 1.3 + n * 1.7);
        p.y += 0.34 / n * cos(n * 1.3 * p.x - t + n * 0.9);
    }

    float wave = sin(p.x * 5.8 + p.y * 3.0);
    float fold = 0.5 + 0.5 * wave;
    float sheen = pow(fold, 14.0);
    float body = pow(fold, 2.6);

    float mask = 0.1 + 0.9 * smoothstep(0.4, 0.85, uv.x + (uv.y - 0.6) * 0.25);
    mask *= smoothstep(0.0, 0.6, uv.y);

    vec3 c = mix(color * (0.55 + 0.45 * fold), vec3(1.0), sheen * 0.3);
    float a = (body * 0.58 + sheen * 0.32) * mask;
    a += (hash(gl_FragCoord.xy) - 0.5) * 0.03 * mask;
    a = clamp(a, 0.0, 1.0);
    gl_FragColor = vec4(c * a, a);
}`;

function createProgram(gl: WebGLRenderingContext) {
    const program = gl.createProgram();
    for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export default function Ambient() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const gl = canvas.getContext("webgl", { antialias: false });
        const program = gl && createProgram(gl);
        if (!gl || !program) return; // The page works fine without the light

        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]),
            gl.STATIC_DRAW
        );
        gl.enableVertexAttribArray(0);
        gl.bindAttribLocation(program, 0, "a");
        gl.vertexAttribPointer(
            gl.getAttribLocation(program, "a"),
            2,
            gl.FLOAT,
            false,
            0,
            0
        );
        const size = gl.getUniformLocation(program, "size");
        const time = gl.getUniformLocation(program, "time");
        const colorUniform = gl.getUniformLocation(program, "color");

        const color = [...ambient.target];
        const still = matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        let visible = true;

        const resize = () => {
            // The light is soft, so half resolution is enough.
            canvas.width = Math.ceil(canvas.clientWidth / 2);
            canvas.height = Math.ceil(canvas.clientHeight / 2);
            gl.viewport(0, 0, canvas.width, canvas.height);
        };

        const draw = (now: number) => {
            const ease = still.matches ? 1 : 0.04;
            color.forEach((c, i) => {
                color[i] = c + (ambient.target[i] - c) * ease;
            });
            gl.uniform2f(size, canvas.width, canvas.height);
            gl.uniform1f(time, still.matches ? 0 : now / 1000);
            gl.uniform3f(colorUniform, color[0], color[1], color[2]);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            frame = visible ? requestAnimationFrame(draw) : 0;
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        const visibility = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !frame) frame = requestAnimationFrame(draw);
        });
        visibility.observe(canvas);

        return () => {
            visible = false;
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            visibility.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`${styles.ambient} no-print`}
            aria-hidden
        />
    );
}
